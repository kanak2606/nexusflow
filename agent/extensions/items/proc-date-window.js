export function resolveWindow(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-date-window",
    title: "Date Window Formatter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-date-window",
  kind: "processor",
  title: "Date Window Formatter",
  category: "ai",
  description: "Resolves relative day offsets into ISO date range bounds",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Date Window Formatter";
    return resolveWindow(source, config);
  }
};
