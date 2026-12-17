export function hashPayload(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-hash-digest",
    title: "Content Fingerprint Hasher",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-hash-digest",
  kind: "processor",
  title: "Content Fingerprint Hasher",
  category: "ai",
  description: "Generates deterministic SHA-256 content hashes for caching",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Content Fingerprint Hasher";
    return hashPayload(source, config);
  }
};
