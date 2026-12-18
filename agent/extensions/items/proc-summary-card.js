export function formatCard(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-summary-card",
    title: "Executive Card Formatter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-summary-card",
  kind: "processor",
  title: "Executive Card Formatter",
  category: "ai",
  description: "Formats headline, 3 metrics, and next action into a clean summary",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Executive Card Formatter";
    return formatCard(source, config);
  }
};
