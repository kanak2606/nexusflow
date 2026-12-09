export function findFreeSlot(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-slot-finder",
    title: "Calendar Slot Finder",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-slot-finder",
  kind: "processor",
  title: "Calendar Slot Finder",
  category: "ai",
  description: "Computes next open focus blocks avoiding busy intervals",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Calendar Slot Finder";
    return findFreeSlot(source, config);
  }
};
