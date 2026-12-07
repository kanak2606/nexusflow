import ext, { buildTable } from "../../agent/extensions/items/proc-markdown-table.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-markdown-table executes processor logic and dry-run workflow step", async () => {
    const direct = buildTable("Hello NexusFlow workflow", "align: left");
    assert.equal(direct.processor, "proc-markdown-table");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-markdown-table", title: "Markdown Table Builder", category: "ai", config: "align: left" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-markdown-table"));
  });
}
