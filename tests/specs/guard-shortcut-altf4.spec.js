import guard from "../../agent/extensions/items/guard-shortcut-altf4.js";

export function register(test, assert) {
  test("guard-shortcut-altf4 enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "shortcut-altf4" }).allowed, false);
  });
}
