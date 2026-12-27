import ext, { buildPayload } from "../../agent/extensions/items/conn-trello-card.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-trello-card builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-trello-card");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-trello-card", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-trello-card");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
