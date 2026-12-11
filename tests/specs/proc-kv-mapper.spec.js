import ext, { mapKeyValues } from "../../agent/extensions/items/proc-kv-mapper.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-kv-mapper executes processor logic and dry-run workflow step", async () => {
    const direct = mapKeyValues("Hello NexusFlow workflow", "trim: true");
    assert.equal(direct.processor, "proc-kv-mapper");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-kv-mapper", title: "Key-Value Mapper", category: "ai", config: "trim: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-kv-mapper"));
  });
}
