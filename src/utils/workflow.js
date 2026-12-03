import { EXTRA_INTEGRATION_MAP } from "../data/extensions/index.js";

export function validateFlowClient(flow = {}) {
  const nodes = Array.isArray(flow.nodes) ? flow.nodes : [];
  const edges = Array.isArray(flow.edges) ? flow.edges : [];
  const errors = [];

  if (nodes.length === 0) {
    return { valid: false, errors: ["Workflow has no nodes."] };
  }

  const ids = new Set(nodes.map((n) => n.id));
  const adj = new Map([...ids].map((id) => [id, []]));
  const inDegree = new Map([...ids].map((id) => [id, 0]));

  for (const edge of edges) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) {
      errors.push(`Invalid edge ${edge.from} -> ${edge.to}`);
      continue;
    }
    if (edge.from === edge.to) {
      errors.push(`Self-loop on ${edge.from}`);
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

  if (visited < ids.size) {
    errors.push("Cycle detected in workflow graph.");
  }

  return { valid: errors.length === 0, errors };
}

export const INTEGRATION_TO_CONNECTOR = {
  gsuite: "google-workspace",
  youtube: "youtube-studio",
  instagram: "instagram-publish",
  linkedin: "linkedin-post",
  github: "github-skill",
  browser: "browser-use",
  computer: "computer-use",
  gemini: "gemini-cli",
  ...EXTRA_INTEGRATION_MAP
};
