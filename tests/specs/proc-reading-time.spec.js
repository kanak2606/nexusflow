import ext, { estimateSpeech } from "../../agent/extensions/items/proc-reading-time.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-reading-time executes processor logic and dry-run workflow step", async () => {
    const direct = estimateSpeech("Hello NexusFlow workflow", "wpm: 150");
    assert.equal(direct.processor, "proc-reading-time");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-reading-time", title: "Reading & Speech Timer", category: "ai", config: "wpm: 150" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-reading-time"));
  });
}
