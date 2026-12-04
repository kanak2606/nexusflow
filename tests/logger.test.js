import test from "node:test";
import assert from "node:assert/strict";
import { formatLogEntry } from "../agent/logger.js";

test("formatLogEntry produces structured ISO log lines", () => {
  const line = formatLogEntry("warn", "cdp", "Chrome offline");
  assert.ok(line.includes("[WARN] [cdp] Chrome offline"));
});
