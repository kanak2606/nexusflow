import ext, { buildPayload } from "../../agent/extensions/items/conn-yt-captions-srt.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-yt-captions-srt builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-yt-captions-srt");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-yt-captions-srt", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-yt-captions-srt");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
