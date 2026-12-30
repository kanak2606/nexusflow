import guard from "../../agent/extensions/items/guard-clipboard-pii.js";

export function register(test, assert) {
  test("guard-clipboard-pii enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "clipboard-pii" }).allowed, false);
  });
}
