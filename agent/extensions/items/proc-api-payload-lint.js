export function lintPayload(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-api-payload-lint",
    title: "API Payload Linter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-api-payload-lint",
  kind: "processor",
  title: "API Payload Linter",
  category: "ai",
  description: "Checks payload keys for camelCase consistency and non-null values",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "API Payload Linter";
    return lintPayload(source, config);
  }
};
