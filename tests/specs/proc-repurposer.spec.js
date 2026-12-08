import ext, { repurposeText } from "../../agent/extensions/items/proc-repurposer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-repurposer executes processor logic and dry-run workflow step", async () => {
    const direct = repurposeText("Hello NexusFlow workflow", "channels: 3");
    assert.equal(direct.processor, "proc-repurposer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-repurposer", title: "Content Repurposer", category: "ai", config: "channels: 3" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-repurposer"));
  });
}
