import guard from "../../agent/extensions/items/guard-origin-auth.js";

export function register(test, assert) {
  test("guard-origin-auth enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "origin-auth" }).allowed, false);
  });
}
