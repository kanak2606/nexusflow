import ext, { findFreeSlot } from "../../agent/extensions/items/proc-slot-finder.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-slot-finder executes processor logic and dry-run workflow step", async () => {
    const direct = findFreeSlot("Hello NexusFlow workflow", "durationMin: 30");
    assert.equal(direct.processor, "proc-slot-finder");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-slot-finder", title: "Calendar Slot Finder", category: "ai", config: "durationMin: 30" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-slot-finder"));
  });
}
