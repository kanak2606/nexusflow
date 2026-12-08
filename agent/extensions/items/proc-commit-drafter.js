export function draftCommit(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-commit-drafter",
    title: "Conventional Commit Drafter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-commit-drafter",
  kind: "processor",
  title: "Conventional Commit Drafter",
  category: "ai",
  description: "Synthesizes feat/fix/docs conventional commit titles from summaries",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Conventional Commit Drafter";
    return draftCommit(source, config);
  }
};
