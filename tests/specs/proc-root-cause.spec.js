import ext, { analyzeError } from "../../agent/extensions/items/proc-root-cause.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-root-cause executes processor logic and dry-run workflow step", async () => {
    const direct = analyzeError("Hello NexusFlow workflow", "includeStack: true");
    assert.equal(direct.processor, "proc-root-cause");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-root-cause", title: "Root-Cause Analyzer", category: "ai", config: "includeStack: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-root-cause"));
  });
}
