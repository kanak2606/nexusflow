import ext, { computeJitter } from "../../agent/extensions/items/proc-cron-jitter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-cron-jitter executes processor logic and dry-run workflow step", async () => {
    const direct = computeJitter("Hello NexusFlow workflow", "maxJitterMin: 15");
    assert.equal(direct.processor, "proc-cron-jitter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-cron-jitter", title: "Schedule Jitter Calculator", category: "ai", config: "maxJitterMin: 15" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-cron-jitter"));
  });
}
