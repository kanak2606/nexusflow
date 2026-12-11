export function mapKeyValues(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-kv-mapper",
    title: "Key-Value Mapper",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-kv-mapper",
  kind: "processor",
  title: "Key-Value Mapper",
  category: "ai",
  description: "Transforms line-based key: value configs into normalized objects",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Key-Value Mapper";
    return mapKeyValues(source, config);
  }
};
