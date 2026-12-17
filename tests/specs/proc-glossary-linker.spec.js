import ext, { linkTerms } from "../../agent/extensions/items/proc-glossary-linker.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-glossary-linker executes processor logic and dry-run workflow step", async () => {
    const direct = linkTerms("Hello NexusFlow workflow", "format: bold");
    assert.equal(direct.processor, "proc-glossary-linker");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-glossary-linker", title: "Glossary Term Highlighter", category: "ai", config: "format: bold" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-glossary-linker"));
  });
}
