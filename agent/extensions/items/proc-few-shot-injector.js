export function injectExamples(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-few-shot-injector",
    title: "Few-Shot Example Injector",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-few-shot-injector",
  kind: "processor",
  title: "Few-Shot Example Injector",
  category: "ai",
  description: "Prepends curated input/output pairs before the active prompt",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Few-Shot Example Injector";
    return injectExamples(source, config);
  }
};
