import ext, { buildPayload } from "../../agent/extensions/items/conn-ig-bio-utm.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-ig-bio-utm builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-ig-bio-utm");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-ig-bio-utm", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-ig-bio-utm");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
