import ext, { buildPayload } from "../../agent/extensions/items/conn-notion-db-row.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-notion-db-row builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-notion-db-row");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-notion-db-row", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-notion-db-row");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
