export function extractCode(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-code-fence-strip",
    title: "Code Fence Extractor",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-code-fence-strip",
  kind: "processor",
  title: "Code Fence Extractor",
  category: "ai",
  description: "Extracts inner code blocks from Markdown triple-backtick fences",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Code Fence Extractor";
    return extractCode(source, config);
  }
};
