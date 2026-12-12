import ext, { buildChangelog } from "../../agent/extensions/items/proc-changelog-diff.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-changelog-diff executes processor logic and dry-run workflow step", async () => {
    const direct = buildChangelog("Hello NexusFlow workflow", "category: added");
    assert.equal(direct.processor, "proc-changelog-diff");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-changelog-diff", title: "Changelog Entry Builder", category: "ai", config: "category: added" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-changelog-diff"));
  });
}
