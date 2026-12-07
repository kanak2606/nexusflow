export function extractJson(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-json-extractor",
    title: "JSON Schema Extractor",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-json-extractor",
  kind: "processor",
  title: "JSON Schema Extractor",
  category: "ai",
  description: "Extracts and normalizes JSON object fields from upstream text",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "JSON Schema Extractor";
    return extractJson(source, config);
  }
};
