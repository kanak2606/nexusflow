import ext, { scoreHeadline } from "../../agent/extensions/items/proc-headline-scorer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-headline-scorer executes processor logic and dry-run workflow step", async () => {
    const direct = scoreHeadline("Hello NexusFlow workflow", "targetChars: 60");
    assert.equal(direct.processor, "proc-headline-scorer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-headline-scorer", title: "Headline Hook Scorer", category: "ai", config: "targetChars: 60" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-headline-scorer"));
  });
}
