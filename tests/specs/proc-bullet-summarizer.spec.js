import ext, { summarizeBullets } from "../../agent/extensions/items/proc-bullet-summarizer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-bullet-summarizer executes processor logic and dry-run workflow step", async () => {
    const direct = summarizeBullets("Hello NexusFlow workflow", "maxBullets: 3");
    assert.equal(direct.processor, "proc-bullet-summarizer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-bullet-summarizer", title: "Bullet Summarizer", category: "ai", config: "maxBullets: 3" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-bullet-summarizer"));
  });
}
