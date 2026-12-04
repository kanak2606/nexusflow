import test from "node:test";
import assert from "node:assert/strict";
import { resolveStudioShortcut } from "../src/utils/shortcuts.js";

test("resolveStudioShortcut ignores inputs and maps canvas shortcuts", () => {
  assert.equal(resolveStudioShortcut({ key: "Delete", target: { tagName: "INPUT" } }), null);
  assert.equal(resolveStudioShortcut({ key: "Delete", target: { tagName: "DIV" } }), "delete");
  assert.equal(resolveStudioShortcut({ key: "z", ctrlKey: true, target: { tagName: "DIV" } }), "undo");
  assert.equal(resolveStudioShortcut({ key: "d", ctrlKey: true, target: { tagName: "DIV" } }), "duplicate");
});
