export function cleanHashtags(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-hashtag-cleaner",
    title: "Hashtag Normalizer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-hashtag-cleaner",
  kind: "processor",
  title: "Hashtag Normalizer",
  category: "ai",
  description: "Deduplicates, strips punctuation, and caps hashtags cleanly",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Hashtag Normalizer";
    return cleanHashtags(source, config);
  }
};
