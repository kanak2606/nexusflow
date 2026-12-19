import ext, { buildPayload } from "../../agent/extensions/items/conn-yt-slot-picker.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-yt-slot-picker builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-yt-slot-picker");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-yt-slot-picker", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-yt-slot-picker");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
