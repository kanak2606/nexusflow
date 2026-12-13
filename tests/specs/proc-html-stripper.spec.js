import ext, { stripHtmlTags } from "../../agent/extensions/items/proc-html-stripper.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-html-stripper executes processor logic and dry-run workflow step", async () => {
    const direct = stripHtmlTags("Hello NexusFlow workflow", "collapseSpace: true");
    assert.equal(direct.processor, "proc-html-stripper");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-html-stripper", title: "Plaintext Extractor", category: "ai", config: "collapseSpace: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-html-stripper"));
  });
}
