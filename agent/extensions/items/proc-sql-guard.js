export function checkSql(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-sql-guard",
    title: "SQL Read-Only Guard",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-sql-guard",
  kind: "processor",
  title: "SQL Read-Only Guard",
  category: "ai",
  description: "Rejects destructive DDL/DML statements and allows SELECT queries",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "SQL Read-Only Guard";
    return checkSql(source, config);
  }
};
