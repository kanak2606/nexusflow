import ext, { extractEntities } from "../../agent/extensions/items/proc-entity-extractor.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-entity-extractor executes processor logic and dry-run workflow step", async () => {
    const direct = extractEntities("Hello NexusFlow workflow", "includeUrls: true");
    assert.equal(direct.processor, "proc-entity-extractor");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-entity-extractor", title: "Named Entity Extractor", category: "ai", config: "includeUrls: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-entity-extractor"));
  });
}
