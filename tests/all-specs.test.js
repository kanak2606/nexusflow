import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SPECS_DIR = path.resolve("tests", "specs");

if (fs.existsSync(SPECS_DIR)) {
  const files = fs.readdirSync(SPECS_DIR).filter((f) => f.endsWith(".spec.js")).sort();
  for (const file of files) {
    const mod = await import(pathToFileURL(path.join(SPECS_DIR, file)).href);
    if (typeof mod.register === "function") {
      mod.register(test, assert);
    }
  }
}

test("spec runner initialized cleanly", () => {
  assert.ok(true);
});
