import ext, { buildPayload } from "../../agent/extensions/items/conn-gc-focus-block.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gc-focus-block builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gc-focus-block");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gc-focus-block", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gc-focus-block");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
