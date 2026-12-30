import guard from "../../agent/extensions/items/guard-type-rate.js";

export function register(test, assert) {
  test("guard-type-rate enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "type-rate" }).allowed, false);
  });
}
