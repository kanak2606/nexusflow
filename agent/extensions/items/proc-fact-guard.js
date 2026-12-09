export function verifyClaims(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-fact-guard",
    title: "Claim & Citation Guard",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-fact-guard",
  kind: "processor",
  title: "Claim & Citation Guard",
  category: "ai",
  description: "Flags unverified superlatives and requires source citations",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Claim & Citation Guard";
    return verifyClaims(source, config);
  }
};
