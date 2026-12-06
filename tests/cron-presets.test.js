import test from "node:test";
import assert from "node:assert/strict";
import { CRON_PRESETS } from "../src/utils/cron-presets.js";

test("CRON_PRESETS provides valid schedule presets", () => {
  assert.equal(CRON_PRESETS.length, 3);
  assert.ok(CRON_PRESETS.every((p) => p.value.startsWith("cron:")));
});
