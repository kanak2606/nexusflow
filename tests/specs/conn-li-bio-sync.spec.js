import ext, { buildPayload } from "../../agent/extensions/items/conn-li-bio-sync.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-li-bio-sync builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-li-bio-sync");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-li-bio-sync", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-li-bio-sync");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
