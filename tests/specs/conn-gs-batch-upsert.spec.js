import ext, { buildPayload } from "../../agent/extensions/items/conn-gs-batch-upsert.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gs-batch-upsert builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gs-batch-upsert");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gs-batch-upsert", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gs-batch-upsert");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
