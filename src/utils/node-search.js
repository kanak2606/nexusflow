export function filterCanvasNodes(nodes = [], query = "") {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return nodes;
  return nodes.filter((n) => `${n.title} ${n.category} ${n.type}`.toLowerCase().includes(q));
}
