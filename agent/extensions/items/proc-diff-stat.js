export function summarizeDiffSize(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-diff-stat",
    title: "Change Volume Summarizer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-diff-stat",
  kind: "processor",
  title: "Change Volume Summarizer",
  category: "ai",
  description: "Counts added/removed lines and estimates review size (S/M/L)",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Change Volume Summarizer";
    return summarizeDiffSize(source, config);
  }
};
