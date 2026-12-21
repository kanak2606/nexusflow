import ext, { buildPayload } from "../../agent/extensions/items/conn-gd-meeting-doc.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gd-meeting-doc builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gd-meeting-doc");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gd-meeting-doc", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gd-meeting-doc");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
