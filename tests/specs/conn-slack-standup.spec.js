import ext, { buildPayload } from "../../agent/extensions/items/conn-slack-standup.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-slack-standup builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-slack-standup");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-slack-standup", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-slack-standup");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
