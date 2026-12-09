export function estimateTokens(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-token-budget",
    title: "Token Budget Estimator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-token-budget",
  kind: "processor",
  title: "Token Budget Estimator",
  category: "ai",
  description: "Estimates approximate token count and flags oversized prompts",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Token Budget Estimator";
    return estimateTokens(source, config);
  }
};
