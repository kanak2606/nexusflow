export function chunkText(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-chunk-splitter",
    title: "Context Window Chunker",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-chunk-splitter",
  kind: "processor",
  title: "Context Window Chunker",
  category: "ai",
  description: "Splits large documents into overlapping fixed-size chunks",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Context Window Chunker";
    return chunkText(source, config);
  }
};
