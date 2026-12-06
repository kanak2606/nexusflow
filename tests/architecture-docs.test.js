import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("architecture doc and changelog exist and are non-empty", () => {
  assert.ok(fs.readFileSync("docs/ARCHITECTURE.md", "utf8").includes("Studio Canvas"));
  assert.ok(fs.readFileSync("CHANGELOG.md", "utf8").includes("v0.3.0"));
});
