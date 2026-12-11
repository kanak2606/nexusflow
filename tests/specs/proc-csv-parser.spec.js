import ext, { parseCsv } from "../../agent/extensions/items/proc-csv-parser.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-csv-parser executes processor logic and dry-run workflow step", async () => {
    const direct = parseCsv("Hello NexusFlow workflow", "delimiter: comma");
    assert.equal(direct.processor, "proc-csv-parser");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-csv-parser", title: "CSV Row Parser", category: "ai", config: "delimiter: comma" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-csv-parser"));
  });
}
