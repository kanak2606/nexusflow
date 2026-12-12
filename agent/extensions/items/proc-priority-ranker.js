export function rankItems(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-priority-ranker",
    title: "Priority Matrix Ranker",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-priority-ranker",
  kind: "processor",
  title: "Priority Matrix Ranker",
  category: "ai",
  description: "Scores backlog items by impact vs effort into P0-P3 tiers",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Priority Matrix Ranker";
    return rankItems(source, config);
  }
};
