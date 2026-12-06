import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("documented connector and control modules exist on disk", () => {
  const required = [
    "docs/CONNECTORS.md",
    "docs/LOCAL_CONTROL.md",
    "agent/connectors/google-workspace.js",
    "agent/connectors/youtube.js",
    "agent/connectors/instagram.js",
    "agent/connectors/linkedin.js",
    "agent/connectors/webhook.js",
    "agent/control/browser-cdp.js",
    "agent/control/computer-use.js"
  ];
  for (const file of required) {
    assert.equal(fs.existsSync(file), true, `Missing documented file: ${file}`);
  }
});
