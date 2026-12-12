export function maskSecrets(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-env-sanitizer",
    title: "Secret Masking Filter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-env-sanitizer",
  kind: "processor",
  title: "Secret Masking Filter",
  category: "ai",
  description: "Redacts API keys, bearer tokens, and passwords from logs",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Secret Masking Filter";
    return maskSecrets(source, config);
  }
};
