export function computeJitter(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-cron-jitter",
    title: "Schedule Jitter Calculator",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-cron-jitter",
  kind: "processor",
  title: "Schedule Jitter Calculator",
  category: "ai",
  description: "Adds bounded random minute offsets to avoid thundering herds",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Schedule Jitter Calculator";
    return computeJitter(source, config);
  }
};
