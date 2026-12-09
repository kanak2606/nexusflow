import ext, { estimateTokens } from "../../agent/extensions/items/proc-token-budget.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-token-budget executes processor logic and dry-run workflow step", async () => {
    const direct = estimateTokens("Hello NexusFlow workflow", "maxTokens: 4000");
    assert.equal(direct.processor, "proc-token-budget");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-token-budget", title: "Token Budget Estimator", category: "ai", config: "maxTokens: 4000" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-token-budget"));
  });
}
