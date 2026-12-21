import ext, { buildPayload } from "../../agent/extensions/items/conn-gv-folder-org.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gv-folder-org builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gv-folder-org");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gv-folder-org", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gv-folder-org");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
