import ext, { inspectDiff } from "../../agent/extensions/items/proc-diff-reviewer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-diff-reviewer executes processor logic and dry-run workflow step", async () => {
    const direct = inspectDiff("Hello NexusFlow workflow", "flagTodo: true");
    assert.equal(direct.processor, "proc-diff-reviewer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-diff-reviewer", title: "Code Diff Reviewer", category: "ai", config: "flagTodo: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-diff-reviewer"));
  });
}
