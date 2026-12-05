import test from "node:test";
import assert from "node:assert/strict";
import { filterCanvasNodes } from "../src/utils/node-search.js";

test("filterCanvasNodes matches title, category, or type", () => {
  const nodes = [
    { id: "1", title: "Trend Radar", category: "trigger", type: "cron-trigger" },
    { id: "2", title: "Gemini", category: "ai", type: "gemini-cli" }
  ];
  assert.equal(filterCanvasNodes(nodes, "gemini").length, 1);
});
