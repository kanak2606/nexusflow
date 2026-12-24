import ext, { buildPayload } from "../../agent/extensions/items/conn-telegram-bot.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-telegram-bot builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-telegram-bot");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-telegram-bot", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-telegram-bot");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
