import ext, { hashPayload } from "../../agent/extensions/items/proc-hash-digest.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-hash-digest executes processor logic and dry-run workflow step", async () => {
    const direct = hashPayload("Hello NexusFlow workflow", "algo: sha256");
    assert.equal(direct.processor, "proc-hash-digest");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-hash-digest", title: "Content Fingerprint Hasher", category: "ai", config: "algo: sha256" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-hash-digest"));
  });
}
