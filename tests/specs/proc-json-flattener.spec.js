import ext, { flattenObject } from "../../agent/extensions/items/proc-json-flattener.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-json-flattener executes processor logic and dry-run workflow step", async () => {
    const direct = flattenObject("Hello NexusFlow workflow", "depth: 4");
    assert.equal(direct.processor, "proc-json-flattener");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-json-flattener", title: "Nested JSON Flattener", category: "ai", config: "depth: 4" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-json-flattener"));
  });
}
