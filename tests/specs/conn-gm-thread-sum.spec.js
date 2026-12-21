import ext, { buildPayload } from "../../agent/extensions/items/conn-gm-thread-sum.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gm-thread-sum builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gm-thread-sum");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gm-thread-sum", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gm-thread-sum");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
