import ext, { resolveWindow } from "../../agent/extensions/items/proc-date-window.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-date-window executes processor logic and dry-run workflow step", async () => {
    const direct = resolveWindow("Hello NexusFlow workflow", "tz: local");
    assert.equal(direct.processor, "proc-date-window");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-date-window", title: "Date Window Formatter", category: "ai", config: "tz: local" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-date-window"));
  });
}
