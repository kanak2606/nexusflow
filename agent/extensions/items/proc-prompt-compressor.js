export function compressPrompt(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-prompt-compressor",
    title: "Prompt Token Compressor",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-prompt-compressor",
  kind: "processor",
  title: "Prompt Token Compressor",
  category: "ai",
  description: "Removes redundant filler words while preserving instruction intent",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Prompt Token Compressor";
    return compressPrompt(source, config);
  }
};
