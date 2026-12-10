import ext, { makeSlug } from "../../agent/extensions/items/proc-slug-generator.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-slug-generator executes processor logic and dry-run workflow step", async () => {
    const direct = makeSlug("Hello NexusFlow workflow", "maxLen: 64");
    assert.equal(direct.processor, "proc-slug-generator");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-slug-generator", title: "URL Slug Generator", category: "ai", config: "maxLen: 64" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-slug-generator"));
  });
}
