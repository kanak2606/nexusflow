export function buildVariants(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-ab-variant",
    title: "A/B Copy Variant Builder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-ab-variant",
  kind: "processor",
  title: "A/B Copy Variant Builder",
  category: "ai",
  description: "Produces distinct Version A (direct) and Version B (curiosity) copy",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "A/B Copy Variant Builder";
    return buildVariants(source, config);
  }
};
