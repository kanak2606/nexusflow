import ext, { buildPayload } from "../../agent/extensions/items/conn-gh-pr-comment.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gh-pr-comment builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gh-pr-comment");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gh-pr-comment", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gh-pr-comment");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
