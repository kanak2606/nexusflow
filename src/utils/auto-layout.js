export function autoLayoutWorkflow(flow = {}) {
  const nodes = Array.isArray(flow.nodes) ? flow.nodes : [];
  const edges = Array.isArray(flow.edges) ? flow.edges : [];
  const depth = new Map(nodes.map((n) => [n.id, 0]));

  for (let i = 0; i < nodes.length; i++) {
    for (const edge of edges) {
      if (depth.has(edge.from) && depth.has(edge.to)) {
        depth.set(edge.to, Math.max(depth.get(edge.to), depth.get(edge.from) + 1));
      }
    }
  }

  const columns = new Map();
  const laidOut = nodes.map((node) => {
    const col = depth.get(node.id) || 0;
    const row = columns.get(col) || 0;
    columns.set(col, row + 1);
    return { ...node, x: 56 + col * 280, y: 100 + row * 120 };
  });

  return { nodes: laidOut, edges };
}
