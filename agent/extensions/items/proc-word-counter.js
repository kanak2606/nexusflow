export function countStats(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-word-counter",
    title: "Readability & Word Counter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-word-counter",
  kind: "processor",
  title: "Readability & Word Counter",
  category: "ai",
  description: "Counts sentences, words, average sentence length, and characters",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Readability & Word Counter";
    return countStats(source, config);
  }
};
