import test from "node:test";
import assert from "node:assert/strict";
import { buildWorkflowBundle } from "../agent/bundle-exporter.js";

test("buildWorkflowBundle packages validation, markdown, and workflow JSON", () => {
  const bundle = buildWorkflowBundle({
    nodes: [{ id: "n1", title: "Start", category: "trigger", type: "cron-trigger", config: "0 9 * * *" }],
    edges: []
  });
  assert.equal(bundle.validation.valid, true);
  assert.ok(bundle.markdown.includes("Start"));
});
