export function clusterKeywords(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-seo-keywords",
    title: "SEO Keyword Clusterer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-seo-keywords",
  kind: "processor",
  title: "SEO Keyword Clusterer",
  category: "ai",
  description: "Groups search terms and extracts primary/secondary keyword tags",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "SEO Keyword Clusterer";
    return clusterKeywords(source, config);
  }
};
