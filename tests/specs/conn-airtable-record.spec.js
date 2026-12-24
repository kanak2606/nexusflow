import ext, { buildPayload } from "../../agent/extensions/items/conn-airtable-record.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-airtable-record builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-airtable-record");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-airtable-record", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-airtable-record");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
