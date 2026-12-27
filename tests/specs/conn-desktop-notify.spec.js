import ext, { buildPayload } from "../../agent/extensions/items/conn-desktop-notify.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-desktop-notify builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-desktop-notify");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-desktop-notify", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-desktop-notify");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
