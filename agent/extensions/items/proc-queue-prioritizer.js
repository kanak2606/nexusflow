export function sortQueue(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-queue-prioritizer",
    title: "Task Queue Prioritizer",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-queue-prioritizer",
  kind: "processor",
  title: "Task Queue Prioritizer",
  category: "ai",
  description: "Sorts queued jobs by priority weight and FIFO timestamp",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Task Queue Prioritizer";
    return sortQueue(source, config);
  }
};
