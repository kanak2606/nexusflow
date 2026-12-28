import guard from "../../agent/extensions/items/guard-cdp-port-range.js";

export function register(test, assert) {
  test("guard-cdp-port-range enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "cdp-port-range" }).allowed, false);
  });
}
