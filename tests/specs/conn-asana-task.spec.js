import ext, { buildPayload } from "../../agent/extensions/items/conn-asana-task.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-asana-task builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-asana-task");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-asana-task", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-asana-task");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
