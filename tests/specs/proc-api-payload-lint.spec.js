import ext, { lintPayload } from "../../agent/extensions/items/proc-api-payload-lint.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-api-payload-lint executes processor logic and dry-run workflow step", async () => {
    const direct = lintPayload("Hello NexusFlow workflow", "strict: false");
    assert.equal(direct.processor, "proc-api-payload-lint");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-api-payload-lint", title: "API Payload Linter", category: "ai", config: "strict: false" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-api-payload-lint"));
  });
}
