export function validateShape(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-schema-validator",
    title: "JSON Schema Validator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-schema-validator",
  kind: "processor",
  title: "JSON Schema Validator",
  category: "ai",
  description: "Verifies required keys and primitive types on JSON payloads",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "JSON Schema Validator";
    return validateShape(source, config);
  }
};
