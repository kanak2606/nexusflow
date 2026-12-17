export function linkTerms(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-glossary-linker",
    title: "Glossary Term Highlighter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-glossary-linker",
  kind: "processor",
  title: "Glossary Term Highlighter",
  category: "ai",
  description: "Finds key technical terms and annotates inline definitions",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Glossary Term Highlighter";
    return linkTerms(source, config);
  }
};
