import ext, { extractCode } from "../../agent/extensions/items/proc-code-fence-strip.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-code-fence-strip executes processor logic and dry-run workflow step", async () => {
    const direct = extractCode("Hello NexusFlow workflow", "lang: any");
    assert.equal(direct.processor, "proc-code-fence-strip");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-code-fence-strip", title: "Code Fence Extractor", category: "ai", config: "lang: any" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-code-fence-strip"));
  });
}
