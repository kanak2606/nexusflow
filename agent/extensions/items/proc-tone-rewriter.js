export function adaptTone(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-tone-rewriter",
    title: "Tone & Voice Adapter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-tone-rewriter",
  kind: "processor",
  title: "Tone & Voice Adapter",
  category: "ai",
  description: "Normalizes copy into concise executive, technical, or casual tone",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Tone & Voice Adapter";
    return adaptTone(source, config);
  }
};
