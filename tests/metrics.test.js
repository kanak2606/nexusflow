import test from "node:test";
import assert from "node:assert/strict";
import { computeRunMetrics } from "../agent/metrics.js";

test("computeRunMetrics computes totals and averages", () => {
  const m = computeRunMetrics([
    { dryRun: true, status: "completed", nodeCount: 3 },
    { dryRun: false, status: "completed", nodeCount: 5 }
  ]);
  assert.equal(m.totalRuns, 2);
  assert.equal(m.dryRuns, 1);
  assert.equal(m.avgNodes, 4);
});
