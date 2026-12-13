import ext, { countStats } from "../../agent/extensions/items/proc-word-counter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-word-counter executes processor logic and dry-run workflow step", async () => {
    const direct = countStats("Hello NexusFlow workflow", "detailed: true");
    assert.equal(direct.processor, "proc-word-counter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-word-counter", title: "Readability & Word Counter", category: "ai", config: "detailed: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-word-counter"));
  });
}
