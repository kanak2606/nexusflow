import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { validateWorkflow } from "./validator.js";
import { interpolatePrompt } from "./template-vars.js";
import { saveRunRecord, listRunRecords, clearRunRecords } from "./history-store.js";
import { loadSettings } from "./settings-store.js";
import { formatLinkedInPost } from "./connectors/linkedin.js";
import { buildYouTubeMetadata } from "./connectors/youtube.js";
import { buildInstagramPost } from "./connectors/instagram.js";
import { buildSheetsAppendRequest, buildGmailDraft } from "./connectors/google-workspace.js";
import { buildCdpEndpoint } from "./control/browser-cdp.js";
import { evaluateDesktopAction } from "./control/computer-use.js";
import { withRetry } from "./retry.js";
import { formatLogEntry } from "./logger.js";
import { runExtensionProcessor, evaluateExtensionGuards } from "./extensions/registry.js";

const jobs = new Map();

export function sortNodes(nodes = [], edges = []) {
  const inDegree = new Map(nodes.map((n) => [n.id, 0]));
  for (const e of edges) {
    if (inDegree.has(e.to)) inDegree.set(e.to, inDegree.get(e.to) + 1);
  }
  const queue = nodes.filter((n) => inDegree.get(n.id) === 0);
  const ordered = [];
  const seen = new Set();

  while (queue.length > 0) {
    const curr = queue.shift();
    if (seen.has(curr.id)) continue;
    seen.add(curr.id);
    ordered.push(curr);
    for (const e of edges) {
      if (e.from === curr.id && inDegree.has(e.to)) {
        const nextDeg = inDegree.get(e.to) - 1;
        inDegree.set(e.to, nextDeg);
        if (nextDeg <= 0) {
          const target = nodes.find((n) => n.id === e.to);
          if (target) queue.push(target);
        }
      }
    }
  }

  for (const n of nodes) {
    if (!seen.has(n.id)) ordered.push(n);
  }
  return ordered;
}

function invokeGeminiCli(prompt, binary = "gemini") {
  return new Promise((resolve) => {
    const cmd = process.platform === "win32" && !binary.endsWith(".cmd") && binary === "gemini"
      ? "gemini.cmd"
      : binary;
    const child = spawn(cmd, ["-p", prompt], {
      stdio: ["ignore", "pipe", "pipe"],
      shell: process.platform === "win32"
    });

    let stdout = "";
    let stderr = "";
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      child.kill();
      resolve({ ok: false, reason: "timeout", output: "Gemini CLI timed out after 30s." });
    }, 30000);

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        ok: false,
        reason: "missing_cli",
        output: `Gemini CLI not found on PATH (${err.message}). Install @google/gemini-cli to enable live execution.`
      });
    });

    child.on("close", (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        ok: code === 0,
        reason: code === 0 ? "completed" : "exit_nonzero",
        output: (stdout || stderr || `Exited with code ${code}`).trim()
      });
    });
  });
}

export function buildConnectorPayload(node, resolvedConfig, prevOutput) {
  const topic = prevOutput || node.title || "NexusFlow automation";
  switch (node.type) {
    case "linkedin-post":
      return formatLinkedInPost({
        topic: node.title,
        takeaways: [resolvedConfig || topic],
        cta: "Built with NexusFlow"
      });
    case "youtube-studio":
      return buildYouTubeMetadata({
        title: node.title,
        summary: resolvedConfig || topic,
        tags: ["automation", "ai", "nexusflow"]
      });
    case "instagram-publish":
      return buildInstagramPost({
        caption: resolvedConfig || topic,
        hashtags: ["automation", "aiagents"],
        mediaType: resolvedConfig.includes("reel") ? "reel" : "carousel"
      });
    case "google-workspace":
      if (resolvedConfig.toLowerCase().includes("gmail")) {
        return buildGmailDraft({ to: "team@example.com", subject: node.title, body: resolvedConfig || topic });
      }
      return buildSheetsAppendRequest({
        spreadsheetId: "active-sheet",
        range: "Topics!A2:C10",
        values: [[node.title, resolvedConfig || topic]]
      });
    default:
      return null;
  }
}

export async function runWorkflowJob(workflow, options = {}) {
  const validation = validateWorkflow(workflow);
  if (!validation.valid) {
    const err = new Error(validation.errors.join("; "));
    err.validation = validation;
    throw err;
  }

  const dryRun = Boolean(options.dryRun);
  const initialInput = options.input ?? "";
  const settings = loadSettings();
  const jobId = randomUUID().slice(0, 8);
  const orderedNodes = sortNodes(workflow.nodes, workflow.edges || []);
  const logs = [
    `[job:${jobId}] Starting ${dryRun ? "dry-run " : ""}workflow with ${orderedNodes.length} node(s)...`
  ];

  const job = {
    id: jobId,
    dryRun,
    status: "running",
    startedAt: new Date().toISOString(),
    steps: [],
    logs
  };
  jobs.set(jobId, job);

  const context = { input: initialInput, prev: { output: initialInput }, node: {} };

  for (const node of orderedNodes) {
    const resolvedConfig = interpolatePrompt(node.config || "", context);
    logs.push(`[node:${node.id}] (${node.category}) ${node.title}`);

    let stepOutput = resolvedConfig || node.title;
    let stepStatus = "ok";

    const extResult = await runExtensionProcessor(node.type, {
      node,
      config: resolvedConfig,
      input: initialInput,
      prevOutput: context.prev.output
    });

    if (extResult !== null && extResult !== undefined) {
      stepOutput = typeof extResult === "string" ? extResult : JSON.stringify(extResult);
      logs.push(`  -> Processor (${node.type}): ${stepOutput.slice(0, 240)}`);
    } else if (node.type === "gemini-cli" || node.category === "ai") {
      const prompt = `Task: ${node.title}\nConfiguration: ${resolvedConfig || "Execute step"}`;
      if (dryRun) {
        stepOutput = `[dry-run] Simulated Gemini CLI (${settings.geminiBinary}) for "${node.title}": ${resolvedConfig || "ok"}`;
        logs.push(`  -> ${stepOutput}`);
      } else {
        const result = await withRetry(() => invokeGeminiCli(prompt, settings.geminiBinary), { retries: Number(node.retries || 0), delayMs: 100 });
        stepOutput = result.output;
        stepStatus = result.ok ? "ok" : result.reason;
        logs.push(`  -> Gemini CLI (${result.reason}): ${result.output.slice(0, 280)}`);
      }
    } else if (node.type === "browser-use") {
      const endpoint = buildCdpEndpoint(settings.cdpPort);
      stepOutput = `Browser Use target ${endpoint} (${resolvedConfig || "ready"})`;
      logs.push(`  -> ${stepOutput}`);
    } else if (node.type === "computer-use") {
      const actionObj = { type: resolvedConfig.split(/[:\s]/)[0] || "inspect", raw: resolvedConfig };
      const policy = evaluateDesktopAction(
        actionObj,
        { requireConfirmation: settings.confirmDesktop }
      );
      const extGuard = policy.allowed ? await evaluateExtensionGuards(actionObj, { settings, node }) : policy;
      const finalVerdict = extGuard.allowed ? policy : extGuard;
      stepStatus = finalVerdict.allowed ? "ok" : "blocked";
      stepOutput = finalVerdict.allowed
        ? `Computer Use allowed (confirm=${policy.needsConfirmation})`
        : `Blocked: ${finalVerdict.reason}`;
      logs.push(`  -> ${stepOutput}`);
    } else {
      const payload = buildConnectorPayload(node, resolvedConfig, context.prev.output);
      if (payload !== null) {
        stepOutput = typeof payload === "string" ? payload : JSON.stringify(payload);
        logs.push(`  -> Connector payload: ${stepOutput.slice(0, 240)}`);
      } else {
        logs.push(`  -> Configured: ${resolvedConfig || "default"}`);
      }
    }

    context.prev = { output: stepOutput, id: node.id, title: node.title };
    context.node[node.id] = { output: stepOutput, status: stepStatus };
    job.steps.push({ id: node.id, title: node.title, category: node.category, status: stepStatus, output: stepOutput });
  }

  job.status = "completed";
  job.finishedAt = new Date().toISOString();
  logs.push(formatLogEntry("info", `job:${jobId}`, "Workflow finished."));

  if (!options.skipHistory) {
    saveRunRecord({
      id: job.id,
      dryRun: job.dryRun,
      status: job.status,
      nodeCount: orderedNodes.length,
      startedAt: job.startedAt,
      finishedAt: job.finishedAt,
      logs: job.logs
    });
  }

  return job;
}

export function listJobs() {
  const persisted = listRunRecords(20);
  if (persisted.length > 0) return persisted;
  return Array.from(jobs.values()).slice(-20).reverse();
}

export function clearJobs() {
  jobs.clear();
  clearRunRecords();
}
