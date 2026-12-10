import ext, { validateShape } from "../../agent/extensions/items/proc-schema-validator.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-schema-validator executes processor logic and dry-run workflow step", async () => {
    const direct = validateShape("Hello NexusFlow workflow", "required: id,title");
    assert.equal(direct.processor, "proc-schema-validator");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-schema-validator", title: "JSON Schema Validator", category: "ai", config: "required: id,title" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-schema-validator"));
  });
}
