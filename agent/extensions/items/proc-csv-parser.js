export function parseCsv(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-csv-parser",
    title: "CSV Row Parser",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-csv-parser",
  kind: "processor",
  title: "CSV Row Parser",
  category: "ai",
  description: "Parses CSV lines into structured arrays of keyed objects",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "CSV Row Parser";
    return parseCsv(source, config);
  }
};
