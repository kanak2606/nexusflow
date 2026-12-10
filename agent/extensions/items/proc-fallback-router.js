export function routeFallback(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-fallback-router",
    title: "Fallback Route Selector",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-fallback-router",
  kind: "processor",
  title: "Fallback Route Selector",
  category: "ai",
  description: "Selects fallback prompt branch when upstream output is empty",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Fallback Route Selector";
    return routeFallback(source, config);
  }
};
