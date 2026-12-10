import ext, { injectExamples } from "../../agent/extensions/items/proc-few-shot-injector.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-few-shot-injector executes processor logic and dry-run workflow step", async () => {
    const direct = injectExamples("Hello NexusFlow workflow", "examples: 2");
    assert.equal(direct.processor, "proc-few-shot-injector");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-few-shot-injector", title: "Few-Shot Example Injector", category: "ai", config: "examples: 2" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-few-shot-injector"));
  });
}
