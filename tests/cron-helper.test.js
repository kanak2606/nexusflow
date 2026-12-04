import test from "node:test";
import assert from "node:assert/strict";
import { describeCron, validateCron } from "../agent/cron-helper.js";

test("describeCron and validateCron format standard expressions", () => {
  assert.equal(describeCron("0 9 * * *"), "Daily at 09:00");
  assert.equal(describeCron("cron: */15 * * * *"), "Every 15 minutes");
  assert.equal(validateCron("bad").valid, false);
  assert.equal(validateCron("0 8 * * 1-5").summary, "Weekdays at 08:00");
});
