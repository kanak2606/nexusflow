import ext, { classifyEmail } from "../../agent/extensions/items/proc-email-triage.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-email-triage executes processor logic and dry-run workflow step", async () => {
    const direct = classifyEmail("Hello NexusFlow workflow", "priority: auto");
    assert.equal(direct.processor, "proc-email-triage");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-email-triage", title: "Email Triage Classifier", category: "ai", config: "priority: auto" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-email-triage"));
  });
}
