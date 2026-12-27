import ext, { buildPayload } from "../../agent/extensions/items/conn-zendesk-reply.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-zendesk-reply builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-zendesk-reply");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-zendesk-reply", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-zendesk-reply");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
