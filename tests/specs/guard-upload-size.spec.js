import guard from "../../agent/extensions/items/guard-upload-size.js";

export function register(test, assert) {
  test("guard-upload-size enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "upload-size" }).allowed, false);
  });
}
