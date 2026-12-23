import ext, { buildPayload } from "../../agent/extensions/items/conn-gh-action-dispatch.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gh-action-dispatch builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gh-action-dispatch");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gh-action-dispatch", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gh-action-dispatch");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
