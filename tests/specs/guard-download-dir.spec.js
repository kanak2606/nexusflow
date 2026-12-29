import guard from "../../agent/extensions/items/guard-download-dir.js";

export function register(test, assert) {
  test("guard-download-dir enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "download-dir" }).allowed, false);
  });
}
