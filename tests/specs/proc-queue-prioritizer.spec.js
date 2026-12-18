import ext, { sortQueue } from "../../agent/extensions/items/proc-queue-prioritizer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-queue-prioritizer executes processor logic and dry-run workflow step", async () => {
    const direct = sortQueue("Hello NexusFlow workflow", "order: desc");
    assert.equal(direct.processor, "proc-queue-prioritizer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-queue-prioritizer", title: "Task Queue Prioritizer", category: "ai", config: "order: desc" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-queue-prioritizer"));
  });
}
