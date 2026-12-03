import test from "node:test";
import assert from "node:assert/strict";
import { parseSkillFrontmatter, inspectSkillByName } from "../agent/skill-parser.js";

test("parseSkillFrontmatter extracts name, description, and body", () => {
  const parsed = parseSkillFrontmatter("---\nname: demo-skill\ndescription: Automates checks\n---\n# Usage\nRun it.");
  assert.equal(parsed.name, "demo-skill");
  assert.equal(parsed.description, "Automates checks");
  assert.ok(parsed.body.includes("# Usage"));
});

test("inspectSkillByName falls back gracefully for catalog skills", () => {
  const info = inspectSkillByName("readme-auto-update");
  assert.equal(info.name, "readme-auto-update");
});
