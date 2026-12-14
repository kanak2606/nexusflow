import ext, { buildChecklist } from "../../agent/extensions/items/proc-checklist-builder.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-checklist-builder executes processor logic and dry-run workflow step", async () => {
    const direct = buildChecklist("Hello NexusFlow workflow", "prefix: [ ]");
    assert.equal(direct.processor, "proc-checklist-builder");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-checklist-builder", title: "QA Checklist Generator", category: "ai", config: "prefix: [ ]" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-checklist-builder"));
  });
}
