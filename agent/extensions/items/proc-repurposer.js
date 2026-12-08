export function repurposeText(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-repurposer",
    title: "Content Repurposer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-repurposer",
  kind: "processor",
  title: "Content Repurposer",
  category: "ai",
  description: "Adapts a single script into short-form hooks and thread snippets",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Content Repurposer";
    return repurposeText(source, config);
  }
};
