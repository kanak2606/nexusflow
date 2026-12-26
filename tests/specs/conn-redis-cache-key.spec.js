import ext, { buildPayload } from "../../agent/extensions/items/conn-redis-cache-key.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-redis-cache-key builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-redis-cache-key");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-redis-cache-key", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-redis-cache-key");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
