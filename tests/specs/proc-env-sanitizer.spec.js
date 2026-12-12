import ext, { maskSecrets } from "../../agent/extensions/items/proc-env-sanitizer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-env-sanitizer executes processor logic and dry-run workflow step", async () => {
    const direct = maskSecrets("Hello NexusFlow workflow", "mask: [REDACTED]");
    assert.equal(direct.processor, "proc-env-sanitizer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-env-sanitizer", title: "Secret Masking Filter", category: "ai", config: "mask: [REDACTED]" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-env-sanitizer"));
  });
}
