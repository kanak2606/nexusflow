import guard from "../../agent/extensions/items/guard-click-bounds.js";

export function register(test, assert) {
  test("guard-click-bounds enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "click-bounds" }).allowed, false);
  });
}
