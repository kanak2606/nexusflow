import guard from "../../agent/extensions/items/guard-block-rm.js";

export function register(test, assert) {
  test("guard-block-rm enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "block-rm" }).allowed, false);
  });
}
