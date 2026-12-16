import ext, { buildOutline } from "../../agent/extensions/items/proc-outline-builder.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-outline-builder executes processor logic and dry-run workflow step", async () => {
    const direct = buildOutline("Hello NexusFlow workflow", "sections: 4");
    assert.equal(direct.processor, "proc-outline-builder");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-outline-builder", title: "Article Outline Builder", category: "ai", config: "sections: 4" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-outline-builder"));
  });
}
