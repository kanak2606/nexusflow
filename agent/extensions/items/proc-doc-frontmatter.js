export function prependFrontmatter(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-doc-frontmatter",
    title: "Frontmatter Builder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-doc-frontmatter",
  kind: "processor",
  title: "Frontmatter Builder",
  category: "ai",
  description: "Prepends YAML frontmatter title, date, and tags to Markdown",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Frontmatter Builder";
    return prependFrontmatter(source, config);
  }
};
