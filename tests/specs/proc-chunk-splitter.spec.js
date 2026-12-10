import ext, { chunkText } from "../../agent/extensions/items/proc-chunk-splitter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-chunk-splitter executes processor logic and dry-run workflow step", async () => {
    const direct = chunkText("Hello NexusFlow workflow", "chunkSize: 500");
    assert.equal(direct.processor, "proc-chunk-splitter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-chunk-splitter", title: "Context Window Chunker", category: "ai", config: "chunkSize: 500" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-chunk-splitter"));
  });
}
