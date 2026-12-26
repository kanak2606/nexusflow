import ext, { buildPayload } from "../../agent/extensions/items/conn-x-thread-post.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-x-thread-post builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-x-thread-post");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-x-thread-post", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-x-thread-post");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
