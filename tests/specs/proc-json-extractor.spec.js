import ext, { extractJson } from "../../agent/extensions/items/proc-json-extractor.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-json-extractor executes processor logic and dry-run workflow step", async () => {
    const direct = extractJson("Hello NexusFlow workflow", "mode: strict_json");
    assert.equal(direct.processor, "proc-json-extractor");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-json-extractor", title: "JSON Schema Extractor", category: "ai", config: "mode: strict_json" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-json-extractor"));
  });
}
