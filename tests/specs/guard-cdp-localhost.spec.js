import guard from "../../agent/extensions/items/guard-cdp-localhost.js";

export function register(test, assert) {
  test("guard-cdp-localhost enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "cdp-localhost" }).allowed, false);
  });
}
