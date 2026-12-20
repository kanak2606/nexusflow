import ext, { buildPayload } from "../../agent/extensions/items/conn-ig-story-poll.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-ig-story-poll builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-ig-story-poll");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-ig-story-poll", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-ig-story-poll");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
