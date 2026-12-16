export function buildOutline(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-outline-builder",
    title: "Article Outline Builder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-outline-builder",
  kind: "processor",
  title: "Article Outline Builder",
  category: "ai",
  description: "Structures H2/H3 section headings from a topic prompt",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Article Outline Builder";
    return buildOutline(source, config);
  }
};
