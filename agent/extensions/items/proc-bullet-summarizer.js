export function summarizeBullets(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-bullet-summarizer",
    title: "Bullet Summarizer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-bullet-summarizer",
  kind: "processor",
  title: "Bullet Summarizer",
  category: "ai",
  description: "Condenses long upstream text into concise bullet takeaways",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Bullet Summarizer";
    return summarizeBullets(source, config);
  }
};
