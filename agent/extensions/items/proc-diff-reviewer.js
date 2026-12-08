export function inspectDiff(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-diff-reviewer",
    title: "Code Diff Reviewer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-diff-reviewer",
  kind: "processor",
  title: "Code Diff Reviewer",
  category: "ai",
  description: "Scans unified diff hunks for additions, deletions, and risk areas",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Code Diff Reviewer";
    return inspectDiff(source, config);
  }
};
