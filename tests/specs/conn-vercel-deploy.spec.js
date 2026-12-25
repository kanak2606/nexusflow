import ext, { buildPayload } from "../../agent/extensions/items/conn-vercel-deploy.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-vercel-deploy builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-vercel-deploy");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-vercel-deploy", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-vercel-deploy");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
