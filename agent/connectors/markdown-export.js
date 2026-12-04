export function workflowToMarkdown(workflow = {}) {
  const nodes = Array.isArray(workflow.nodes) ? workflow.nodes : [];
  const edges = Array.isArray(workflow.edges) ? workflow.edges : [];
  const lines = ["# NexusFlow Workflow", "", "## Nodes", ""];
  for (const node of nodes) {
    lines.push("- **" + node.title + "** (\x60" + node.category + "\x60 / " + node.type + "): " + (node.config || "default"));
  }
  lines.push("", "## Connections", "");
  if (edges.length === 0) {
    lines.push("- None");
  } else {
    for (const edge of edges) {
      lines.push("- \x60" + edge.from + "\x60 -> \x60" + edge.to + "\x60");
    }
  }
  return lines.join("\n");
}
