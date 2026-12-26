import ext, { buildPayload } from "../../agent/extensions/items/conn-reddit-post.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-reddit-post builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-reddit-post");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-reddit-post", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-reddit-post");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
