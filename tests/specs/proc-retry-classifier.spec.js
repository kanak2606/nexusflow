import ext, { classifyFailure } from "../../agent/extensions/items/proc-retry-classifier.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-retry-classifier executes processor logic and dry-run workflow step", async () => {
    const direct = classifyFailure("Hello NexusFlow workflow", "retryable: true");
    assert.equal(direct.processor, "proc-retry-classifier");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-retry-classifier", title: "Transient Error Classifier", category: "ai", config: "retryable: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-retry-classifier"));
  });
}
