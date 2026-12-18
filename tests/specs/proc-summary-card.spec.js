import ext, { formatCard } from "../../agent/extensions/items/proc-summary-card.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-summary-card executes processor logic and dry-run workflow step", async () => {
    const direct = formatCard("Hello NexusFlow workflow", "compact: true");
    assert.equal(direct.processor, "proc-summary-card");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-summary-card", title: "Executive Card Formatter", category: "ai", config: "compact: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-summary-card"));
  });
}
