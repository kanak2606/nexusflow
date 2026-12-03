export function validateWorkflow(workflow = {}) {
  const nodes = Array.isArray(workflow.nodes) ? workflow.nodes : [];
  const edges = Array.isArray(workflow.edges) ? workflow.edges : [];
  const errors = [];
  const warnings = [];

  if (nodes.length === 0) {
    errors.push("Workflow has no nodes.");
    return { valid: false, hasCycle: false, errors, warnings };
  }

  const ids = new Set();
  for (const node of nodes) {
    if (!node?.id) {
      errors.push("Every node must have an id.");
      continue;
    }
    if (ids.has(node.id)) {
      errors.push(`Duplicate node id: ${node.id}`);
    }
    ids.add(node.id);
  }

  const adj = new Map();
  const inDegree = new Map();
  for (const id of ids) {
    adj.set(id, []);
    inDegree.set(id, 0);
  }

  for (const edge of edges) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) {
      errors.push(`Invalid edge ${edge.from} -> ${edge.to}`);
      continue;
    }
    if (edge.from === edge.to) {
      errors.push(`Self-loop detected on node ${edge.from}`);
      continue;
    }
    adj.get(edge.from).push(edge.to);
    inDegree.set(edge.to, inDegree.get(edge.to) + 1);
  }

  const queue = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(id);
  }

  let visited = 0;
  while (queue.length > 0) {
    const curr = queue.shift();
    visited++;
    for (const next of adj.get(curr) || []) {
      const nextDeg = inDegree.get(next) - 1;
      inDegree.set(next, nextDeg);
      if (nextDeg === 0) queue.push(next);
    }
  }

  const hasCycle = visited < ids.size;
  if (hasCycle) {
    errors.push("Workflow graph contains a cycle.");
  }

  if (nodes.length > 1 && edges.length === 0) {
    warnings.push("Multiple nodes exist with no connections between them.");
  }

  return { valid: errors.length === 0, hasCycle, errors, warnings };
}
