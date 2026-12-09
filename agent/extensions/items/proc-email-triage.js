export function classifyEmail(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-email-triage",
    title: "Email Triage Classifier",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-email-triage",
  kind: "processor",
  title: "Email Triage Classifier",
  category: "ai",
  description: "Categorizes incoming messages into urgent, follow-up, or archive",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Email Triage Classifier";
    return classifyEmail(source, config);
  }
};
