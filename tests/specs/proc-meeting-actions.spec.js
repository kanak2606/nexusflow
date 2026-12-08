import ext, { extractActions } from "../../agent/extensions/items/proc-meeting-actions.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-meeting-actions executes processor logic and dry-run workflow step", async () => {
    const direct = extractActions("Hello NexusFlow workflow", "prefix: TODO");
    assert.equal(direct.processor, "proc-meeting-actions");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-meeting-actions", title: "Meeting Action Extractor", category: "ai", config: "prefix: TODO" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-meeting-actions"));
  });
}
