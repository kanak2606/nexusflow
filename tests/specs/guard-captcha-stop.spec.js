import guard from "../../agent/extensions/items/guard-captcha-stop.js";

export function register(test, assert) {
  test("guard-captcha-stop enforces safety rule and allows benign actions", () => {
    assert.equal(guard.kind, "guard");
    assert.equal(guard.evaluate({ type: "inspect" }).allowed, true);
    assert.equal(guard.evaluate({ type: "captcha-stop" }).allowed, false);
  });
}
