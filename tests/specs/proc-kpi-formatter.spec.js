import ext, { formatDelta } from "../../agent/extensions/items/proc-kpi-formatter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-kpi-formatter executes processor logic and dry-run workflow step", async () => {
    const direct = formatDelta("Hello NexusFlow workflow", "precision: 1");
    assert.equal(direct.processor, "proc-kpi-formatter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-kpi-formatter", title: "KPI Delta Formatter", category: "ai", config: "precision: 1" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-kpi-formatter"));
  });
}
