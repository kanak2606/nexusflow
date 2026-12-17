import ext, { buildVariants } from "../../agent/extensions/items/proc-ab-variant.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-ab-variant executes processor logic and dry-run workflow step", async () => {
    const direct = buildVariants("Hello NexusFlow workflow", "variants: 2");
    assert.equal(direct.processor, "proc-ab-variant");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-ab-variant", title: "A/B Copy Variant Builder", category: "ai", config: "variants: 2" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-ab-variant"));
  });
}
