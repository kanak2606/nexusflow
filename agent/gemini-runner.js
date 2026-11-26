import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";

const jobs = new Map();

function sortNodes(nodes = [], edges = []) {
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

function invokeGeminiCli(prompt) {
  return new Promise((resolve) => {
    const cmd = process.platform === "win32" ? "gemini.cmd" : "gemini";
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

export async function runWorkflowJob(workflow) {
  const jobId = randomUUID().slice(0, 8);
  const orderedNodes = sortNodes(workflow?.nodes || [], workflow?.edges || []);
  const logs = [`[job:${jobId}] Starting workflow with ${orderedNodes.length} node(s)...`];

  const job = { id: jobId, status: "running", startedAt: new Date().toISOString(), logs };
  jobs.set(jobId, job);

  for (const node of orderedNodes) {
    logs.push(`[node:${node.id}] (${node.category}) ${node.title}`);
    if (node.type === "gemini-cli" || node.category === "ai") {
      const prompt = `Task: ${node.title}\nConfiguration: ${node.config || "Execute step"}`;
      const result = await invokeGeminiCli(prompt);
      logs.push(`  -> Gemini CLI (${result.reason}): ${result.output.slice(0, 280)}`);
    } else {
      logs.push(`  -> Configured: ${node.config || "default"}`);
    }
  }

  job.status = "completed";
  job.finishedAt = new Date().toISOString();
  logs.push(`[job:${jobId}] Workflow finished.`);
  return job;
}

export function listJobs() {
  return Array.from(jobs.values()).slice(-20).reverse();
}
