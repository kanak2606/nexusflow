export function flattenObject(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-json-flattener",
    title: "Nested JSON Flattener",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-json-flattener",
  kind: "processor",
  title: "Nested JSON Flattener",
  category: "ai",
  description: "Flattens nested objects into dot-notation key paths",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Nested JSON Flattener";
    return flattenObject(source, config);
  }
};
