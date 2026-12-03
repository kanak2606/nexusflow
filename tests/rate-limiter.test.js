import test from "node:test";
import assert from "node:assert/strict";
import { createRateLimiter } from "../agent/rate-limiter.js";

test("createRateLimiter enforces sliding window quota", () => {
  const check = createRateLimiter({ maxPerMinute: 2 });
  assert.equal(check(1000).allowed, true);
  assert.equal(check(2000).allowed, true);
  assert.equal(check(3000).allowed, false);
  assert.equal(check(65000).allowed, true);
});
