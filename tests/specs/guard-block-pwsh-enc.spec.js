import guard from "../../agent/extensions/items/guard-block-pwsh-enc.js";

export function register(test, assert) {
  test("guard-block-pwsh-enc enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "block-pwsh-enc" }).allowed, false);
  });
}
