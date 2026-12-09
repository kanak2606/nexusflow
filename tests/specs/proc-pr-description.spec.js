import ext, { buildPrBody } from "../../agent/extensions/items/proc-pr-description.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-pr-description executes processor logic and dry-run workflow step", async () => {
    const direct = buildPrBody("Hello NexusFlow workflow", "template: standard");
    assert.equal(direct.processor, "proc-pr-description");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-pr-description", title: "PR Summary Drafter", category: "ai", config: "template: standard" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-pr-description"));
  });
}
