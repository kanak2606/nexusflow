import ext, { buildPayload } from "../../agent/extensions/items/conn-stripe-summary.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-stripe-summary builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-stripe-summary");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-stripe-summary", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-stripe-summary");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
