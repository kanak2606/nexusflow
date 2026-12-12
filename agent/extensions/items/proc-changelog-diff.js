export function buildChangelog(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-changelog-diff",
    title: "Changelog Entry Builder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-changelog-diff",
  kind: "processor",
  title: "Changelog Entry Builder",
  category: "ai",
  description: "Formats user-facing release bullet points from technical diffs",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Changelog Entry Builder";
    return buildChangelog(source, config);
  }
};
