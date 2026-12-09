export function analyzeError(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-root-cause",
    title: "Root-Cause Analyzer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-root-cause",
  kind: "processor",
  title: "Root-Cause Analyzer",
  category: "ai",
  description: "Parses error traces and ranks probable root causes",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Root-Cause Analyzer";
    return analyzeError(source, config);
  }
};
