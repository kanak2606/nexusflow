export function buildCtas(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-cta-generator",
    title: "CTA Variant Builder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-cta-generator",
  kind: "processor",
  title: "CTA Variant Builder",
  category: "ai",
  description: "Generates 3 non-spammy calls to action tailored to the topic",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "CTA Variant Builder";
    return buildCtas(source, config);
  }
};
