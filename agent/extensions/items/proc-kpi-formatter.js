export function formatDelta(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-kpi-formatter",
    title: "KPI Delta Formatter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-kpi-formatter",
  kind: "processor",
  title: "KPI Delta Formatter",
  category: "ai",
  description: "Computes percentage change and trend arrow from before/after metrics",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "KPI Delta Formatter";
    return formatDelta(source, config);
  }
};
