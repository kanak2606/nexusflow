import ext, { buildPayload } from "../../agent/extensions/items/conn-cf-kv-sync.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-cf-kv-sync builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-cf-kv-sync");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-cf-kv-sync", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-cf-kv-sync");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
