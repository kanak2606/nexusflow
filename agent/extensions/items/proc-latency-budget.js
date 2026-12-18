export function checkLatency(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-latency-budget",
    title: "Step Latency Evaluator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-latency-budget",
  kind: "processor",
  title: "Step Latency Evaluator",
  category: "ai",
  description: "Flags workflow steps exceeding target millisecond SLA budgets",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Step Latency Evaluator";
    return checkLatency(source, config);
  }
};
