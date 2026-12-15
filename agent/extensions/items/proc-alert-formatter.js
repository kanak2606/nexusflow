export function formatAlert(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-alert-formatter",
    title: "Incident Alert Formatter",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-alert-formatter",
  kind: "processor",
  title: "Incident Alert Formatter",
  category: "ai",
  description: "Formats severity, component, and remediation into an alert card",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Incident Alert Formatter";
    return formatAlert(source, config);
  }
};
