import ext, { extractFaq } from "../../agent/extensions/items/proc-faq-extractor.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-faq-extractor executes processor logic and dry-run workflow step", async () => {
    const direct = extractFaq("Hello NexusFlow workflow", "maxPairs: 5");
    assert.equal(direct.processor, "proc-faq-extractor");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-faq-extractor", title: "FAQ Pair Generator", category: "ai", config: "maxPairs: 5" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-faq-extractor"));
  });
}
