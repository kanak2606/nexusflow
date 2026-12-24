import ext, { buildPayload } from "../../agent/extensions/items/conn-linear-issue.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-linear-issue builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-linear-issue");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-linear-issue", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-linear-issue");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
