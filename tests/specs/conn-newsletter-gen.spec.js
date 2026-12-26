import ext, { buildPayload } from "../../agent/extensions/items/conn-newsletter-gen.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-newsletter-gen builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-newsletter-gen");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-newsletter-gen", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-newsletter-gen");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
