export function buildPrBody(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-pr-description",
    title: "PR Summary Drafter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-pr-description",
  kind: "processor",
  title: "PR Summary Drafter",
  category: "ai",
  description: "Generates structured summary, changes, and test plan sections",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "PR Summary Drafter";
    return buildPrBody(source, config);
  }
};
