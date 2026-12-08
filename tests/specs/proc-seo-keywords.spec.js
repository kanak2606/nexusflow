import ext, { clusterKeywords } from "../../agent/extensions/items/proc-seo-keywords.js";
import { runWorkflowJob } from "../../agent/gemini-runner.js";

export function register(test, assert) {
  test("proc-seo-keywords executes processor logic and dry-run workflow step", async () => {
    const direct = clusterKeywords("Hello NexusFlow workflow", "limit: 10");
    assert.equal(direct.processor, "proc-seo-keywords");
    assert.equal(direct.wordCount, 3);
    assert.equal(ext.kind, "processor");

    const job = await runWorkflowJob(
      {
        nodes: [{ id: "p1", type: "proc-seo-keywords", title: "SEO Keyword Clusterer", category: "ai", config: "limit: 10" }],
        edges: []
      },
      { dryRun: true, input: "Sample input", skipHistory: true }
    );
    assert.equal(job.status, "completed");
    assert.ok(job.steps[0].output.includes("proc-seo-keywords"));
  });
}
