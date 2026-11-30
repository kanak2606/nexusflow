export function validateWorkflow(workflow = {}) {
  const nodes = workflow.nodes || [];
  const edges = workflow.edges || [];
  const ids = new Set(nodes.map((n) => n.id));
  const errors = [];

  for (const edge of edges) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) {
      errors.push(`Invalid edge ${edge.from} -> ${edge.to}`);
    }
  }
  return { valid: errors.length === 0, errors };
}
