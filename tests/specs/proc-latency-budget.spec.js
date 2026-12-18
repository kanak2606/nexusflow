import ext, { checkLatency } from "../../agent/extensions/items/proc-latency-budget.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-latency-budget executes processor logic and dry-run workflow step", async () => {
    const direct = checkLatency("Hello NexusFlow workflow", "slaMs: 2000");
    assert.equal(direct.processor, "proc-latency-budget");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-latency-budget", title: "Step Latency Evaluator", category: "ai", config: "slaMs: 2000" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-latency-budget"));
  });
}
