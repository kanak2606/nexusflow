import test from "node:test";
import assert from "node:assert/strict";
import { mapJobStepsToStatus } from "../src/utils/step-status.js";

test("mapJobStepsToStatus indexes execution status by node id", () => {
  const mapped = mapJobStepsToStatus([{ id: "n1", status: "ok" }, { id: "n2", status: "blocked" }]);
  assert.equal(mapped.n1, "ok");
  assert.equal(mapped.n2, "blocked");
});
