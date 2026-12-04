import test from "node:test";
import assert from "node:assert/strict";
import { workflowToMarkdown } from "../agent/connectors/markdown-export.js";

test("workflowToMarkdown renders nodes and edges cleanly", () => {
  const md = workflowToMarkdown({
    nodes: [{ id: "n1", title: "Trend", category: "trigger", type: "cron-trigger", config: "0 9 * * *" }],
    edges: []
  });
  assert.ok(md.includes("# NexusFlow Workflow"));
  assert.ok(md.includes("Trend"));
});
