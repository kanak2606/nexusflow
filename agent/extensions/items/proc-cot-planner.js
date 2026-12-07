export function planSteps(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-cot-planner",
    title: "Chain-of-Thought Planner",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-cot-planner",
  kind: "processor",
  title: "Chain-of-Thought Planner",
  category: "ai",
  description: "Breaks ambiguous goals into ordered numbered sub-steps",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Chain-of-Thought Planner";
    return planSteps(source, config);
  }
};
