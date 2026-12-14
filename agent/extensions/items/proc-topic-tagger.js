export function tagTopic(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-topic-tagger",
    title: "Auto Topic Tagger",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-topic-tagger",
  kind: "processor",
  title: "Auto Topic Tagger",
  category: "ai",
  description: "Assigns domain tags (ai, dev, media, automation) from content",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Auto Topic Tagger";
    return tagTopic(source, config);
  }
};
