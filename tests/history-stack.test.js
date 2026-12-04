import test from "node:test";
import assert from "node:assert/strict";
import { createHistoryState, pushHistory, undoHistory, redoHistory } from "../src/utils/history-stack.js";

test("history stack supports push, undo, and redo transitions", () => {
  let h = createHistoryState({ count: 1 });
  h = pushHistory(h, { count: 2 });
  assert.equal(h.present.count, 2);
  h = undoHistory(h);
  assert.equal(h.present.count, 1);
  h = redoHistory(h);
  assert.equal(h.present.count, 2);
});
