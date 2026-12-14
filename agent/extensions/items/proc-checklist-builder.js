export function buildChecklist(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-checklist-builder",
    title: "QA Checklist Generator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-checklist-builder",
  kind: "processor",
  title: "QA Checklist Generator",
  category: "ai",
  description: "Turns feature specs into pass/fail verification checklist items",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "QA Checklist Generator";
    return buildChecklist(source, config);
  }
};
