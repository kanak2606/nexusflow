import ext, { buildPayload } from "../../agent/extensions/items/conn-figma-tokens.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-figma-tokens builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-figma-tokens");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-figma-tokens", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-figma-tokens");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
