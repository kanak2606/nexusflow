import ext, { planSteps } from "../../agent/extensions/items/proc-cot-planner.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-cot-planner executes processor logic and dry-run workflow step", async () => {
    const direct = planSteps("Hello NexusFlow workflow", "steps: 4");
    assert.equal(direct.processor, "proc-cot-planner");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-cot-planner", title: "Chain-of-Thought Planner", category: "ai", config: "steps: 4" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-cot-planner"));
  });
}
