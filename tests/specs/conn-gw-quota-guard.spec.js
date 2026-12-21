import ext, { buildPayload } from "../../agent/extensions/items/conn-gw-quota-guard.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gw-quota-guard builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gw-quota-guard");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gw-quota-guard", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gw-quota-guard");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
