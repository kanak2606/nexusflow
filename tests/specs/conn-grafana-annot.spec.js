import ext, { buildPayload } from "../../agent/extensions/items/conn-grafana-annot.js";
import { runExtensionPreview } from "../../agent/extensions/registry.js";

export function register(test, assert) {
  test("conn-grafana-annot builds connector preview payload via registry", async () => {
    const direct = buildPayload({ topic: "Test Topic" });
    assert.equal(direct.connector, "conn-grafana-annot");
    assert.equal(direct.topic, "Test Topic");
    assert.equal(ext.kind, "connector");

    const preview = await runExtensionPreview("conn-grafana-annot", { topic: "Preview Check" });
    assert.equal(preview.connector, "conn-grafana-annot");
    assert.equal(preview.payload.topic, "Preview Check");
  });
}
