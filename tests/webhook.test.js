import test from "node:test";
import assert from "node:assert/strict";
import { validateWebhookUrl, sendWebhook } from "../agent/connectors/webhook.js";

test("webhook validator and dry-run dispatch handle valid and invalid URLs", async () => {
  assert.equal(validateWebhookUrl("ftp://bad").valid, false);
  assert.equal(validateWebhookUrl("https://example.com/hook").valid, true);
  const dry = await sendWebhook("https://example.com/hook", { event: "test" }, { dryRun: true });
  assert.equal(dry.ok, true);
  assert.equal(dry.dryRun, true);
});
