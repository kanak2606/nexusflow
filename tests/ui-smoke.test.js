import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { validateFlowClient, INTEGRATION_TO_CONNECTOR } from "../src/utils/workflow.js";
import { CONNECTORS, INTEGRATIONS, TEMPLATES } from "../src/data/catalog.js";

test("UI catalog and client workflow validation cover all integrations and templates", () => {
  for (const integration of INTEGRATIONS) {
    const connectorId = INTEGRATION_TO_CONNECTOR[integration.id];
    assert.ok(connectorId, `Missing connector mapping for ${integration.id}`);
    assert.ok(
      CONNECTORS.some((c) => c.id === connectorId),
      `Connector ${connectorId} missing from CONNECTORS catalog`
    );
  }

  for (const [key, tpl] of Object.entries(TEMPLATES)) {
    const check = validateFlowClient(tpl);
    assert.equal(check.valid, true, `Template ${key} failed client validation: ${check.errors.join(", ")}`);
  }

  assert.equal(
    validateFlowClient({
      nodes: [{ id: "a" }, { id: "b" }],
      edges: [{ from: "a", to: "b" }, { from: "b", to: "a" }]
    }).valid,
    false
  );
});

test("Vite production build artifacts exist when built", () => {
  const distIndex = path.resolve("dist", "index.html");
  if (fs.existsSync(distIndex)) {
    const html = fs.readFileSync(distIndex, "utf8");
    assert.ok(html.includes("NexusFlow"));
  }
});
