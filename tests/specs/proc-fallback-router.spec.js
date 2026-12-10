import ext, { routeFallback } from "../../agent/extensions/items/proc-fallback-router.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-fallback-router executes processor logic and dry-run workflow step", async () => {
    const direct = routeFallback("Hello NexusFlow workflow", "fallback: default");
    assert.equal(direct.processor, "proc-fallback-router");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-fallback-router", title: "Fallback Route Selector", category: "ai", config: "fallback: default" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-fallback-router"));
  });
}
