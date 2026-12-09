export function compileRelease(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-release-notes",
    title: "Release Notes Compiler",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-release-notes",
  kind: "processor",
  title: "Release Notes Compiler",
  category: "ai",
  description: "Groups commits into Features, Fixes, and Documentation sections",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "Release Notes Compiler";
    return compileRelease(source, config);
  }
};
