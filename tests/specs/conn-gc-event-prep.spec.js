import ext, { buildPayload } from "../../agent/extensions/items/conn-gc-event-prep.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gc-event-prep builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gc-event-prep");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gc-event-prep", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gc-event-prep");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
