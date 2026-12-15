export function extractFaq(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-faq-extractor",
    title: "FAQ Pair Generator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-faq-extractor",
  kind: "processor",
  title: "FAQ Pair Generator",
  category: "ai",
  description: "Extracts Q&A pairs from documentation or transcript blocks",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "FAQ Pair Generator";
    return extractFaq(source, config);
  }
};
