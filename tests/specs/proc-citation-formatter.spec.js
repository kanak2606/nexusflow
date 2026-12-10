import ext, { formatCitations } from "../../agent/extensions/items/proc-citation-formatter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-citation-formatter executes processor logic and dry-run workflow step", async () => {
    const direct = formatCitations("Hello NexusFlow workflow", "style: markdown");
    assert.equal(direct.processor, "proc-citation-formatter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-citation-formatter", title: "Citation Formatter", category: "ai", config: "style: markdown" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-citation-formatter"));
  });
}
