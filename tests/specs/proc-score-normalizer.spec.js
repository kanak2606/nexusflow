import ext, { normalizeScore } from "../../agent/extensions/items/proc-score-normalizer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-score-normalizer executes processor logic and dry-run workflow step", async () => {
    const direct = normalizeScore("Hello NexusFlow workflow", "max: 100");
    assert.equal(direct.processor, "proc-score-normalizer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-score-normalizer", title: "Score Normalizer (0-100)", category: "ai", config: "max: 100" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-score-normalizer"));
  });
}
