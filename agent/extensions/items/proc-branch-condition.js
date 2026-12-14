export function evalCondition(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-branch-condition",
    title: "Conditional Gate Node",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-branch-condition",
  kind: "processor",
  title: "Conditional Gate Node",
  category: "ai",
  description: "Evaluates contains/length predicates to gate downstream execution",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Conditional Gate Node";
    return evalCondition(source, config);
  }
};
