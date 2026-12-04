import test from "node:test";
import assert from "node:assert/strict";
import { splitScriptIntoScenes } from "../agent/connectors/youtube-scenes.js";

test("splitScriptIntoScenes calculates cues and duration", () => {
  const board = splitScriptIntoScenes("Hook viewers fast. Explain the core agent loop. End with CTA.", 5);
  assert.equal(board.totalScenes, 3);
  assert.equal(board.totalDurationSec, 15);
  assert.equal(board.scenes[1].scene, 2);
});
