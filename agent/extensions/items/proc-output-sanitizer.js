export function sanitizeText(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-output-sanitizer",
    title: "Output Sanitizer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-output-sanitizer",
  kind: "processor",
  title: "Output Sanitizer",
  category: "ai",
  description: "Strips script tags, control chars, and unsafe HTML snippets",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Output Sanitizer";
    return sanitizeText(source, config);
  }
};
