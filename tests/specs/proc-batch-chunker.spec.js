import ext, { chunkBatch } from "../../agent/extensions/items/proc-batch-chunker.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-batch-chunker executes processor logic and dry-run workflow step", async () => {
    const direct = chunkBatch("Hello NexusFlow workflow", "batchSize: 5");
    assert.equal(direct.processor, "proc-batch-chunker");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-batch-chunker", title: "Batch Item Chunker", category: "ai", config: "batchSize: 5" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-batch-chunker"));
  });
}
