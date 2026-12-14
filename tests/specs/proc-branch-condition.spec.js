import ext, { evalCondition } from "../../agent/extensions/items/proc-branch-condition.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-branch-condition executes processor logic and dry-run workflow step", async () => {
    const direct = evalCondition("Hello NexusFlow workflow", "minLen: 1");
    assert.equal(direct.processor, "proc-branch-condition");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-branch-condition", title: "Conditional Gate Node", category: "ai", config: "minLen: 1" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-branch-condition"));
  });
}
