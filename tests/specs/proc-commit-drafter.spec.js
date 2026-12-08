import ext, { draftCommit } from "../../agent/extensions/items/proc-commit-drafter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-commit-drafter executes processor logic and dry-run workflow step", async () => {
    const direct = draftCommit("Hello NexusFlow workflow", "scope: auto");
    assert.equal(direct.processor, "proc-commit-drafter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-commit-drafter", title: "Conventional Commit Drafter", category: "ai", config: "scope: auto" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-commit-drafter"));
  });
}
