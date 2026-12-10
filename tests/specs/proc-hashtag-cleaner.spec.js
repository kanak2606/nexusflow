import ext, { cleanHashtags } from "../../agent/extensions/items/proc-hashtag-cleaner.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-hashtag-cleaner executes processor logic and dry-run workflow step", async () => {
    const direct = cleanHashtags("Hello NexusFlow workflow", "maxTags: 12");
    assert.equal(direct.processor, "proc-hashtag-cleaner");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-hashtag-cleaner", title: "Hashtag Normalizer", category: "ai", config: "maxTags: 12" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-hashtag-cleaner"));
  });
}
