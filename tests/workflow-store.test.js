import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { listSavedWorkflows, saveNamedWorkflow } from "../agent/workflow-store.js";

test("workflow-store saves and lists named workflows", () => {
  const file = path.join(os.tmpdir(), `nf-wf-${Date.now()}.json`);
  saveNamedWorkflow("Daily Shorts", { nodes: [{ id: "n1" }], edges: [] }, file);
  const list = listSavedWorkflows(file);
  assert.equal(list.length, 1);
  assert.equal(list[0].name, "Daily Shorts");
  fs.unlinkSync(file);
});
