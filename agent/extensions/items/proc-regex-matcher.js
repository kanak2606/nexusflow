export function matchRegex(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-regex-matcher",
    title: "Regex Capture Node",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-regex-matcher",
  kind: "processor",
  title: "Regex Capture Node",
  category: "ai",
  description: "Applies safe pattern matching against upstream text payloads",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Regex Capture Node";
    return matchRegex(source, config);
  }
};
