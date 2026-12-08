import ext, { checkSql } from "../../agent/extensions/items/proc-sql-guard.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-sql-guard executes processor logic and dry-run workflow step", async () => {
    const direct = checkSql("Hello NexusFlow workflow", "readOnly: true");
    assert.equal(direct.processor, "proc-sql-guard");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-sql-guard", title: "SQL Read-Only Guard", category: "ai", config: "readOnly: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-sql-guard"));
  });
}
