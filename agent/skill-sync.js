import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const BUILTIN_CATALOG = [
  {
    name: "readme-auto-update",
    source: "github:wuisabel-gif/readme-auto-update",
    description: "Analyze repositories and refresh project or profile READMEs automatically."
  },
  {
    name: "gh-project-management",
    source: "github:yu-iskw/github-project-skills",
    description: "Manage GitHub Projects v2 boards, items, and status fields via gh CLI."
  },
  {
    name: "gh-issue-management",
    source: "github:yu-iskw/github-project-skills",
    description: "Create, triage, label, and link GitHub issues and sub-issues."
  },
  {
    name: "youtube-skill",
    source: "local:skills/youtube-skill",
    description: "Generate YouTube SEO titles, descriptions, chapters, tags, and upload metadata."
  },
  {
    name: "linkedin-content-sync",
    source: "catalog:social/linkedin",
    description: "Turn engineering notes and commits into concise LinkedIn thought-leadership drafts."
  }
];

function readLocalSkills() {
  const skillsDir = path.join(os.homedir(), ".gemini", "config", "skills");
  if (!fs.existsSync(skillsDir)) return [];

  const entries = fs.readdirSync(skillsDir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const skillMd = path.join(skillsDir, entry.name, "SKILL.md");
    if (!fs.existsSync(skillMd)) continue;

    const raw = fs.readFileSync(skillMd, "utf8").slice(0, 1200);
    const descMatch = raw.match(/description:\s*>?-?\s*([\s\S]*?)(?:\n\w+:|\n---)/i);
    const description = descMatch ? descMatch[1].replace(/\s+/g, " ").trim() : "Installed local agent skill.";
    results.push({
      name: entry.name,
      source: "local:~/.gemini/config/skills",
      description: description.slice(0, 140)
    });
  }
  return results;
}

export function searchSkills(query = "") {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const combined = [...readLocalSkills(), ...BUILTIN_CATALOG];
  const deduped = new Map();

  for (const item of combined) {
    if (!deduped.has(item.name)) deduped.set(item.name, item);
  }

  const all = Array.from(deduped.values());
  if (terms.length === 0) return all.slice(0, 12);

  return all
    .map((skill) => {
      const haystack = `${skill.name} ${skill.description} ${skill.source}`.toLowerCase();
      const score = terms.reduce((acc, term) => acc + (haystack.includes(term) ? 1 : 0), 0);
      return { skill, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.skill)
    .slice(0, 12);
}
