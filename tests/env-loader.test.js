import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadEnvFile, summarizeEnvKeys } from "../agent/env-loader.js";

test("loadEnvFile parses key-value pairs and summarizeEnvKeys hides secret values", () => {
  const tmpFile = path.join(os.tmpdir(), `nf-env-${Date.now()}.env`);
  fs.writeFileSync(tmpFile, "# comment\nGEMINI_API_KEY=secret123\nPORT=3456\n", "utf8");
  const parsed = loadEnvFile(tmpFile);
  assert.equal(parsed.GEMINI_API_KEY, "secret123");
  assert.equal(summarizeEnvKeys(tmpFile).length, 2);
  fs.unlinkSync(tmpFile);
});
