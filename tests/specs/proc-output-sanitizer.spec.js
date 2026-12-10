import ext, { sanitizeText } from "../../agent/extensions/items/proc-output-sanitizer.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-output-sanitizer executes processor logic and dry-run workflow step", async () => {
    const direct = sanitizeText("Hello NexusFlow workflow", "stripHtml: true");
    assert.equal(direct.processor, "proc-output-sanitizer");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-output-sanitizer", title: "Output Sanitizer", category: "ai", config: "stripHtml: true" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-output-sanitizer"));
  });
}
