import ext, { buildPayload } from "../../agent/extensions/items/conn-ig-reel-cover.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-ig-reel-cover builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-ig-reel-cover");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-ig-reel-cover", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-ig-reel-cover");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
