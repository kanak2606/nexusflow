import ext, { splitThread } from "../../agent/extensions/items/proc-thread-splitter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-thread-splitter executes processor logic and dry-run workflow step", async () => {
    const direct = splitThread("Hello NexusFlow workflow", "maxChars: 275");
    assert.equal(direct.processor, "proc-thread-splitter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-thread-splitter", title: "Social Thread Splitter", category: "ai", config: "maxChars: 275" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-thread-splitter"));
  });
}
