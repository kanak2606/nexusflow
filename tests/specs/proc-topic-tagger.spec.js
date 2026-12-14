import ext, { tagTopic } from "../../agent/extensions/items/proc-topic-tagger.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-topic-tagger executes processor logic and dry-run workflow step", async () => {
    const direct = tagTopic("Hello NexusFlow workflow", "maxTags: 4");
    assert.equal(direct.processor, "proc-topic-tagger");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-topic-tagger", title: "Auto Topic Tagger", category: "ai", config: "maxTags: 4" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-topic-tagger"));
  });
}
