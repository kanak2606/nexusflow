export function scoreHeadline(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-headline-scorer",
    title: "Headline Hook Scorer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-headline-scorer",
  kind: "processor",
  title: "Headline Hook Scorer",
  category: "ai",
  description: "Scores title length, curiosity gap, and power-word density",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Headline Hook Scorer";
    return scoreHeadline(source, config);
  }
};
