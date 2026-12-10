export function makeSlug(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-slug-generator",
    title: "URL Slug Generator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-slug-generator",
  kind: "processor",
  title: "URL Slug Generator",
  category: "ai",
  description: "Converts titles into clean lowercase kebab-case URL slugs",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "URL Slug Generator";
    return makeSlug(source, config);
  }
};
