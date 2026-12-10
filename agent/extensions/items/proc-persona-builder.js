export function buildPersona(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-persona-builder",
    title: "Persona Prompt Builder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-persona-builder",
  kind: "processor",
  title: "Persona Prompt Builder",
  category: "ai",
  description: "Wraps task instructions with role, constraints, and output format",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Persona Prompt Builder";
    return buildPersona(source, config);
  }
};
