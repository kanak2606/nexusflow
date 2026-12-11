import ext, { dedupeItems } from "../../agent/extensions/items/proc-dedupe-list.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-dedupe-list executes processor logic and dry-run workflow step", async () => {
    const direct = dedupeItems("Hello NexusFlow workflow", "caseSensitive: false");
    assert.equal(direct.processor, "proc-dedupe-list");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-dedupe-list", title: "List Deduplicator", category: "ai", config: "caseSensitive: false" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-dedupe-list"));
  });
}
