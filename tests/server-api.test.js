import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { createAppServer } from "../server.js";

async function startTestServer() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "nexusflow-api-"));
  const settingsPath = path.join(tmpDir, "settings.json");
  const server = createAppServer({ settingsPath });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  return {
    baseUrl,
    close: async () => {
      await new Promise((resolve) => server.close(resolve));
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  };
}

test("HTTP API endpoints handle health, validation, settings, connector preview, and dry-run execution", async () => {
  const srv = await startTestServer();
  try {
    const health = await (await fetch(`${srv.baseUrl}/api/health`)).json();
    assert.equal(health.ok, true);

    const skills = await (await fetch(`${srv.baseUrl}/api/skills/search?q=linkedin`)).json();
    assert.ok(Array.isArray(skills.skills) && skills.skills.length > 0);

    const badFlow = await (
      await fetch(`${srv.baseUrl}/api/workflows/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nodes: [{ id: "a" }, { id: "b" }],
          edges: [{ from: "a", to: "b" }, { from: "b", to: "a" }]
        })
      })
    ).json();
    assert.equal(badFlow.valid, false);
    assert.equal(badFlow.hasCycle, true);

    const saved = await (
      await fetch(`${srv.baseUrl}/api/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cdpPort: "9444", theme: "light", confirmDesktop: false })
      })
    ).json();
    assert.equal(saved.cdpPort, "9444");

    const loaded = await (await fetch(`${srv.baseUrl}/api/settings`)).json();
    assert.equal(loaded.cdpPort, "9444");

    const preview = await (
      await fetch(`${srv.baseUrl}/api/connectors/preview`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ connectorId: "youtube" })
      })
    ).json();
    assert.equal(preview.connector, "youtube");
    assert.ok(preview.payload.title);

    const runRes = await fetch(`${srv.baseUrl}/api/agent/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dryRun: true,
        input: "API Smoke Test",
        workflow: {
          nodes: [{ id: "n1", type: "gemini-cli", title: "Step 1", category: "ai", config: "Run {{input}}" }],
          edges: []
        }
      })
    });
    assert.equal(runRes.status, 200);
    const job = await runRes.json();
    assert.equal(job.status, "completed");
    assert.ok(job.logs.some((line) => line.includes("API Smoke Test")));

    const invalidRun = await fetch(`${srv.baseUrl}/api/agent/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflow: { nodes: [], edges: [] } })
    });
    assert.equal(invalidRun.status, 400);
  } finally {
    await srv.close();
  }
});
