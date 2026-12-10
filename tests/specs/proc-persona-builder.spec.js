import ext, { buildPersona } from "../../agent/extensions/items/proc-persona-builder.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-persona-builder executes processor logic and dry-run workflow step", async () => {
    const direct = buildPersona("Hello NexusFlow workflow", "role: engineer");
    assert.equal(direct.processor, "proc-persona-builder");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-persona-builder", title: "Persona Prompt Builder", category: "ai", config: "role: engineer" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-persona-builder"));
  });
}
