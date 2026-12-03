import fs from "node:fs";
import path from "node:path";
import os from "node:os";

export function parseSkillFrontmatter(markdown = "") {
  const match = String(markdown).match(/^---\s*\n([\s\S]*?)\n---/);
  if (!match) return { name: "", description: "", body: String(markdown).trim() };
  const fm = match[1];
  const name = fm.match(/^name:\s*(.+)$/m)?.[1]?.trim() || "";
  const description = fm.match(/^description:\s*(.+)$/m)?.[1]?.trim() || "";
  const body = String(markdown).slice(match[0].length).trim();
  return { name, description, body };
}

export function inspectSkillByName(name = "") {
  const safeName = path.basename(String(name || "").trim());
  if (!safeName) return null;
  const skillFile = path.join(os.homedir(), ".gemini", "config", "skills", safeName, "SKILL.md");
  if (!fs.existsSync(skillFile)) {
    return { name: safeName, source: "catalog", description: "Catalog skill definition", body: "" };
  }
  const raw = fs.readFileSync(skillFile, "utf8");
  const parsed = parseSkillFrontmatter(raw);
  return {
    name: parsed.name || safeName,
    source: "local:~/.gemini/config/skills",
    description: parsed.description,
    bodyPreview: parsed.body.slice(0, 400)
  };
}
