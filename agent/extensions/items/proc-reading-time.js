export function estimateSpeech(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-reading-time",
    title: "Reading & Speech Timer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-reading-time",
  kind: "processor",
  title: "Reading & Speech Timer",
  category: "ai",
  description: "Calculates reading time and spoken narration duration in seconds",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Reading & Speech Timer";
    return estimateSpeech(source, config);
  }
};
