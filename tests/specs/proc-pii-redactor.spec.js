import ext, { redactPii } from "../../agent/extensions/items/proc-pii-redactor.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-pii-redactor executes processor logic and dry-run workflow step", async () => {
    const direct = redactPii("Hello NexusFlow workflow", "keepDomain: false");
    assert.equal(direct.processor, "proc-pii-redactor");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-pii-redactor", title: "PII Email & Phone Masker", category: "ai", config: "keepDomain: false" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-pii-redactor"));
  });
}
