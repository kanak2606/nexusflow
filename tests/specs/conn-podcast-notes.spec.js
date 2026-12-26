import ext, { buildPayload } from "../../agent/extensions/items/conn-podcast-notes.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-podcast-notes builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-podcast-notes");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-podcast-notes", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-podcast-notes");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
