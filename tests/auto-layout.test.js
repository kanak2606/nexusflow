import test from "node:test";
import assert from "node:assert/strict";
import { autoLayoutWorkflow } from "../src/utils/auto-layout.js";

test("autoLayoutWorkflow places connected nodes in left-to-right columns", () => {
  const out = autoLayoutWorkflow({
    nodes: [{ id: "a", x: 0, y: 0 }, { id: "b", x: 0, y: 0 }],
    edges: [{ from: "a", to: "b" }]
  });
  assert.ok(out.nodes[1].x > out.nodes[0].x);
});
