import ext, { buildPayload } from "../../agent/extensions/items/conn-ig-audio-cue.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-ig-audio-cue builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-ig-audio-cue");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-ig-audio-cue", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-ig-audio-cue");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
