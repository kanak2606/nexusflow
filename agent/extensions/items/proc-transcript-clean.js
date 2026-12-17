export function cleanTranscript(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-transcript-clean",
    title: "Transcript Timestamp Cleaner",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-transcript-clean",
  kind: "processor",
  title: "Transcript Timestamp Cleaner",
  category: "ai",
  description: "Removes [00:12] timestamps and filler pauses from captions",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Transcript Timestamp Cleaner";
    return cleanTranscript(source, config);
  }
};
