import ext, { mergeBlocks } from "../../agent/extensions/items/proc-template-merger.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-template-merger executes processor logic and dry-run workflow step", async () => {
    const direct = mergeBlocks("Hello NexusFlow workflow", "separator: ---");
    assert.equal(direct.processor, "proc-template-merger");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-template-merger", title: "Multi-Source Merger", category: "ai", config: "separator: ---" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-template-merger"));
  });
}
