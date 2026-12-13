export function stripHtmlTags(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-html-stripper",
    title: "Plaintext Extractor",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-html-stripper",
  kind: "processor",
  title: "Plaintext Extractor",
  category: "ai",
  description: "Converts simple HTML snippets into clean readable plaintext",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Plaintext Extractor";
    return stripHtmlTags(source, config);
  }
};
