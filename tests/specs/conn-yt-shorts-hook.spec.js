import ext, { buildPayload } from "../../agent/extensions/items/conn-yt-shorts-hook.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-yt-shorts-hook builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-yt-shorts-hook");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-yt-shorts-hook", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-yt-shorts-hook");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
