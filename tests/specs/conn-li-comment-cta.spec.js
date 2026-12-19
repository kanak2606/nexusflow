import ext, { buildPayload } from "../../agent/extensions/items/conn-li-comment-cta.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-li-comment-cta builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-li-comment-cta");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-li-comment-cta", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-li-comment-cta");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
