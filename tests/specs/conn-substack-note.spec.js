import ext, { buildPayload } from "../../agent/extensions/items/conn-substack-note.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-substack-note builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-substack-note");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-substack-note", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-substack-note");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
