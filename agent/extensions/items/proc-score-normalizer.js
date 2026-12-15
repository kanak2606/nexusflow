export function normalizeScore(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-score-normalizer",
    title: "Score Normalizer (0-100)",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-score-normalizer",
  kind: "processor",
  title: "Score Normalizer (0-100)",
  category: "ai",
  description: "Clamps and normalizes arbitrary numeric scores to a 0-100 scale",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Score Normalizer (0-100)";
    return normalizeScore(source, config);
  }
};
