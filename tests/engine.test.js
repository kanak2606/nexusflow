import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { validateWorkflow } from "../agent/validator.js";
import { interpolatePrompt } from "../agent/template-vars.js";
import { runWorkflowJob, sortNodes } from "../agent/gemini-runner.js";
import { saveRunRecord, listRunRecords, clearRunRecords } from "../agent/history-store.js";
import { loadSettings, saveSettings } from "../agent/settings-store.js";

test("validateWorkflow checks empty graphs, dangling edges, self-loops, and cycles", () => {
  assert.equal(validateWorkflow({ nodes: [], edges: [] }).valid, false);
  assert.equal(validateWorkflow({ nodes: [{ id: "a" }], edges: [{ from: "a", to: "b" }] }).valid, false);
  assert.equal(validateWorkflow({ nodes: [{ id: "a" }], edges: [{ from: "a", to: "a" }] }).valid, false);

  const cyclic = validateWorkflow({
    nodes: [{ id: "a" }, { id: "b" }],
    edges: [{ from: "a", to: "b" }, { from: "b", to: "a" }]
  });
  assert.equal(cyclic.valid, false);
  assert.equal(cyclic.hasCycle, true);

  const valid = validateWorkflow({
    nodes: [{ id: "a" }, { id: "b" }],
    edges: [{ from: "a", to: "b" }]
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.hasCycle, false);
});

test("interpolatePrompt resolves nested context variables and missing keys safely", () => {
  assert.equal(interpolatePrompt("Topic: {{input}}", { input: "AI Agents" }), "Topic: AI Agents");
  assert.equal(interpolatePrompt("Prev={{prev.output}}", { prev: { output: "Done" } }), "Prev=Done");
  assert.equal(interpolatePrompt("Missing={{foo.bar}}", {}), "Missing=");
});

test("sortNodes produces topological execution order", () => {
  const ordered = sortNodes(
    [{ id: "c" }, { id: "b" }, { id: "a" }],
    [{ from: "a", to: "b" }, { from: "b", to: "c" }]
  );
  assert.deepEqual(ordered.map((n) => n.id), ["a", "b", "c"]);
});

test("runWorkflowJob executes dry-run with template propagation and blocks destructive computer-use", async () => {
  const job = await runWorkflowJob(
    {
      nodes: [
        { id: "n1", type: "gemini-cli", title: "Draft", category: "ai", config: "Write about {{input}}" },
        { id: "n2", type: "linkedin-post", title: "Share", category: "media", config: "{{prev.output}}" },
        { id: "n3", type: "computer-use", title: "Safety", category: "control", config: "format_disk" }
      ],
      edges: [{ from: "n1", to: "n2" }, { from: "n2", to: "n3" }]
    },
    { dryRun: true, input: "Local Agents", skipHistory: true }
  );

  assert.equal(job.status, "completed");
  assert.equal(job.steps.length, 3);
  assert.ok(job.steps[0].output.includes("Write about Local Agents"));
  assert.ok(job.steps[1].output.includes("Simulated Gemini CLI"));
  assert.equal(job.steps[2].status, "blocked");
});

test("history-store and settings-store persist and sanitize JSON state", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "nexusflow-test-"));
  const histFile = path.join(tmpDir, "history.json");
  const settingsFile = path.join(tmpDir, "settings.json");

  saveRunRecord({ id: "job1", status: "completed" }, histFile);
  assert.equal(listRunRecords(10, histFile).length, 1);
  clearRunRecords(histFile);
  assert.equal(listRunRecords(10, histFile).length, 0);

  const saved = saveSettings({ cdpPort: "9333", theme: "light", confirmDesktop: false }, settingsFile);
  assert.equal(saved.cdpPort, "9333");
  assert.equal(saved.theme, "light");
  assert.equal(saved.confirmDesktop, false);
  assert.equal(loadSettings(settingsFile).cdpPort, "9333");

  fs.rmSync(tmpDir, { recursive: true, force: true });
});
