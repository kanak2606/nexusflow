import ext, { summarizeDiffSize } from "../../agent/extensions/items/proc-diff-stat.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-diff-stat executes processor logic and dry-run workflow step", async () => {
    const direct = summarizeDiffSize("Hello NexusFlow workflow", "unit: lines");
    assert.equal(direct.processor, "proc-diff-stat");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-diff-stat", title: "Change Volume Summarizer", category: "ai", config: "unit: lines" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-diff-stat"));
  });
}
