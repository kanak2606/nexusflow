import ext, { buildPayload } from "../../agent/extensions/items/conn-local-file-sync.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-local-file-sync builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-local-file-sync");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-local-file-sync", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-local-file-sync");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
