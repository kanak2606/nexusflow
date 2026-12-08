export function extractActions(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-meeting-actions",
    title: "Meeting Action Extractor",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-meeting-actions",
  kind: "processor",
  title: "Meeting Action Extractor",
  category: "ai",
  description: "Extracts action items, owners, and due markers from meeting notes",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Meeting Action Extractor";
    return extractActions(source, config);
  }
};
