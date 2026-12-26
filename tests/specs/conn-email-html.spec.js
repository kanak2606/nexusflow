import ext, { buildPayload } from "../../agent/extensions/items/conn-email-html.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-email-html builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-email-html");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-email-html", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-email-html");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
