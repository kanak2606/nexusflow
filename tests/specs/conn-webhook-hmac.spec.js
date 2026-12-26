import ext, { buildPayload } from "../../agent/extensions/items/conn-webhook-hmac.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-webhook-hmac builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-webhook-hmac");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-webhook-hmac", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-webhook-hmac");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
