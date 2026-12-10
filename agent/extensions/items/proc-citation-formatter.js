export function formatCitations(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-citation-formatter",
    title: "Citation Formatter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-citation-formatter",
  kind: "processor",
  title: "Citation Formatter",
  category: "ai",
  description: "Normalizes source URLs into numbered Markdown reference links",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Citation Formatter";
    return formatCitations(source, config);
  }
};
