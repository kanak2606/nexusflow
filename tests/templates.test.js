import test from "node:test";
import assert from "node:assert/strict";
import { GITHUB_TEMPLATE } from "../src/data/github-template.js";
import { validateFlowClient } from "../src/utils/workflow.js";

test("GITHUB_TEMPLATE is a valid 3-node workflow", () => {
  assert.equal(GITHUB_TEMPLATE.nodes.length, 3);
  assert.equal(validateFlowClient(GITHUB_TEMPLATE).valid, true);
});
