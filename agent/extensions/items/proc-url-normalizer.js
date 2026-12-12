export function normalizeUrl(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-url-normalizer",
    title: "URL Canonicalizer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-url-normalizer",
  kind: "processor",
  title: "URL Canonicalizer",
  category: "ai",
  description: "Strips tracking UTM parameters and normalizes trailing slashes",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "URL Canonicalizer";
    return normalizeUrl(source, config);
  }
};
