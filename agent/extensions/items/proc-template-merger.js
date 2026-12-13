export function mergeBlocks(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-template-merger",
    title: "Multi-Source Merger",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-template-merger",
  kind: "processor",
  title: "Multi-Source Merger",
  category: "ai",
  description: "Combines upstream outputs into a unified structured context block",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Multi-Source Merger";
    return mergeBlocks(source, config);
  }
};
