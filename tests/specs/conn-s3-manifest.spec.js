import ext, { buildPayload } from "../../agent/extensions/items/conn-s3-manifest.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-s3-manifest builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-s3-manifest");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-s3-manifest", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-s3-manifest");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
