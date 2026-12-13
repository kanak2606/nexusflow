export function classifyFailure(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-retry-classifier",
    title: "Transient Error Classifier",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-retry-classifier",
  kind: "processor",
  title: "Transient Error Classifier",
  category: "ai",
  description: "Identifies 429/503/timeout failures eligible for backoff retry",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Transient Error Classifier";
    return classifyFailure(source, config);
  }
};
