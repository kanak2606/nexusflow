import ext, { buildPayload } from "../../agent/extensions/items/conn-shopify-desc.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-shopify-desc builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-shopify-desc");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-shopify-desc", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-shopify-desc");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
