import ext, { normalizeUrl } from "../../agent/extensions/items/proc-url-normalizer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-url-normalizer executes processor logic and dry-run workflow step", async () => {
    const direct = normalizeUrl("Hello NexusFlow workflow", "stripUtm: true");
    assert.equal(direct.processor, "proc-url-normalizer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-url-normalizer", title: "URL Canonicalizer", category: "ai", config: "stripUtm: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-url-normalizer"));
  });
}
