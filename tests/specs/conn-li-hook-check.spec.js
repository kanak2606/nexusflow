import ext, { buildPayload } from "../../agent/extensions/items/conn-li-hook-check.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-li-hook-check builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-li-hook-check");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-li-hook-check", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-li-hook-check");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
