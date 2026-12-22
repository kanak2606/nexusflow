import ext, { buildPayload } from "../../agent/extensions/items/conn-gh-issue-create.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-gh-issue-create builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-gh-issue-create");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-gh-issue-create", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-gh-issue-create");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
