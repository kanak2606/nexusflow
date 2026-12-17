import ext, { prependFrontmatter } from "../../agent/extensions/items/proc-doc-frontmatter.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-doc-frontmatter executes processor logic and dry-run workflow step", async () => {
    const direct = prependFrontmatter("Hello NexusFlow workflow", "format: yaml");
    assert.equal(direct.processor, "proc-doc-frontmatter");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-doc-frontmatter", title: "Frontmatter Builder", category: "ai", config: "format: yaml" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-doc-frontmatter"));
  });
}
