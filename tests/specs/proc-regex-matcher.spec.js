import ext, { matchRegex } from "../../agent/extensions/items/proc-regex-matcher.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-regex-matcher executes processor logic and dry-run workflow step", async () => {
    const direct = matchRegex("Hello NexusFlow workflow", "flags: gi");
    assert.equal(direct.processor, "proc-regex-matcher");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-regex-matcher", title: "Regex Capture Node", category: "ai", config: "flags: gi" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-regex-matcher"));
  });
}
