import ext, { compileRelease } from "../../agent/extensions/items/proc-release-notes.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-release-notes executes processor logic and dry-run workflow step", async () => {
    const direct = compileRelease("Hello NexusFlow workflow", "version: next");
    assert.equal(direct.processor, "proc-release-notes");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-release-notes", title: "Release Notes Compiler", category: "ai", config: "version: next" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-release-notes"));
  });
}
