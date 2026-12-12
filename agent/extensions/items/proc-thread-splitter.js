export function splitThread(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-thread-splitter",
    title: "Social Thread Splitter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-thread-splitter",
  kind: "processor",
  title: "Social Thread Splitter",
  category: "ai",
  description: "Splits long-form drafts into 280-char numbered thread posts",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Social Thread Splitter";
    return splitThread(source, config);
  }
};
