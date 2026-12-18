import ext, { buildPayload } from "../../agent/extensions/items/conn-yt-ab-title.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-yt-ab-title builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-yt-ab-title");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-yt-ab-title", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-yt-ab-title");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
