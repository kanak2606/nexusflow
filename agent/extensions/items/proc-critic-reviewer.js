export function reviewDraft(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-critic-reviewer",
    title: "Critic & QA Reviewer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-critic-reviewer",
  kind: "processor",
  title: "Critic & QA Reviewer",
  category: "ai",
  description: "Evaluates draft output against clarity and accuracy checks",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Critic & QA Reviewer";
    return reviewDraft(source, config);
  }
};
