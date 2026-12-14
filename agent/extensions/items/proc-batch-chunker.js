export function chunkBatch(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-batch-chunker",
    title: "Batch Item Chunker",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-batch-chunker",
  kind: "processor",
  title: "Batch Item Chunker",
  category: "ai",
  description: "Splits array payloads into fixed-size batch envelopes",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Batch Item Chunker";
    return chunkBatch(source, config);
  }
};
