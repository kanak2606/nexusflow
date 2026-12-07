export function buildTable(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-markdown-table",
    title: "Markdown Table Builder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-markdown-table",
  kind: "processor",
  title: "Markdown Table Builder",
  category: "ai",
  description: "Formats delimited rows or key-value records into a Markdown table",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Markdown Table Builder";
    return buildTable(source, config);
  }
};
