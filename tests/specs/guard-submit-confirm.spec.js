import guard from "../../agent/extensions/items/guard-submit-confirm.js";

export function register(test, assert) {
  test("guard-submit-confirm enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "submit-confirm" }).allowed, false);
  });
}
