import test from "node:test";
import assert from "node:assert/strict";
import { snapToGrid, GRID_SIZE } from "../src/utils/grid.js";

test("snapToGrid rounds coordinates to canvas grid", () => {
  assert.equal(snapToGrid(45), 44);
  assert.equal(snapToGrid(0), 10);
  assert.equal(GRID_SIZE, 22);
});
