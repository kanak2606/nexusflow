import ext, { cleanTranscript } from "../../agent/extensions/items/proc-transcript-clean.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-transcript-clean executes processor logic and dry-run workflow step", async () => {
    const direct = cleanTranscript("Hello NexusFlow workflow", "joinLines: true");
    assert.equal(direct.processor, "proc-transcript-clean");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-transcript-clean", title: "Transcript Timestamp Cleaner", category: "ai", config: "joinLines: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-transcript-clean"));
  });
}
