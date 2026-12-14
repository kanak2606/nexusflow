import ext, { compressPrompt } from "../../agent/extensions/items/proc-prompt-compressor.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-prompt-compressor executes processor logic and dry-run workflow step", async () => {
    const direct = compressPrompt("Hello NexusFlow workflow", "aggressive: false");
    assert.equal(direct.processor, "proc-prompt-compressor");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-prompt-compressor", title: "Prompt Token Compressor", category: "ai", config: "aggressive: false" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-prompt-compressor"));
  });
}
