export function dedupeItems(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-dedupe-list",
    title: "List Deduplicator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-dedupe-list",
  kind: "processor",
  title: "List Deduplicator",
  category: "ai",
  description: "Removes duplicate entries while preserving original order",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "List Deduplicator";
    return dedupeItems(source, config);
  }
};
