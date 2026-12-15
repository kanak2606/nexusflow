import ext, { formatAlert } from "../../agent/extensions/items/proc-alert-formatter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-alert-formatter executes processor logic and dry-run workflow step", async () => {
    const direct = formatAlert("Hello NexusFlow workflow", "severity: warn");
    assert.equal(direct.processor, "proc-alert-formatter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-alert-formatter", title: "Incident Alert Formatter", category: "ai", config: "severity: warn" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-alert-formatter"));
  });
}
