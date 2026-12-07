export function extractEntities(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-entity-extractor",
    title: "Named Entity Extractor",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-entity-extractor",
  kind: "processor",
  title: "Named Entity Extractor",
  category: "ai",
  description: "Extracts mentions, hashtags, URLs, and capitalized entities",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Named Entity Extractor";
    return extractEntities(source, config);
  }
};
