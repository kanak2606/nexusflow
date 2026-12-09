import ext, { adaptTone } from "../../agent/extensions/items/proc-tone-rewriter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-tone-rewriter executes processor logic and dry-run workflow step", async () => {
    const direct = adaptTone("Hello NexusFlow workflow", "tone: concise");
    assert.equal(direct.processor, "proc-tone-rewriter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-tone-rewriter", title: "Tone & Voice Adapter", category: "ai", config: "tone: concise" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-tone-rewriter"));
  });
}
