import { validateWorkflow } from "./validator.js";
import { workflowToMarkdown } from "./connectors/markdown-export.js";

export function buildWorkflowBundle(workflow = {}) {
  return {
    exportedAt: new Date().toISOString(),
    validation: validateWorkflow(workflow),
    markdown: workflowToMarkdown(workflow),
    workflow
  };
}
