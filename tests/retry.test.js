import test from "node:test";
import assert from "node:assert/strict";
import { withRetry } from "../agent/retry.js";

test("withRetry retries transient failures and resolves", async () => {
  let calls = 0;
  const result = await withRetry(async () => {
    calls++;
    if (calls < 3) throw new Error("transient");
    return "ok";
  }, { retries: 2, delayMs: 1 });
  assert.equal(result, "ok");
  assert.equal(calls, 3);
});
