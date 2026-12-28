import guard from "../../agent/extensions/items/guard-block-reg.js";

export function register(test, assert) {
  test("guard-block-reg enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "block-reg" }).allowed, false);
  });
}
