import ext, { verifyClaims } from "../../agent/extensions/items/proc-fact-guard.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-fact-guard executes processor logic and dry-run workflow step", async () => {
    const direct = verifyClaims("Hello NexusFlow workflow", "strict: true");
    assert.equal(direct.processor, "proc-fact-guard");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-fact-guard", title: "Claim & Citation Guard", category: "ai", config: "strict: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-fact-guard"));
  });
}
