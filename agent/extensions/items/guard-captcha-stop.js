export default {
  id: "guard-captcha-stop",
  kind: "guard",
  title: "CAPTCHA Hard-Stop Guard",
  category: "control",
  description: "Halts automation immediately when CAPTCHA/Turnstile widgets appear",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("captcha-stop")) {
      return { allowed: false, guard: "guard-captcha-stop", reason: "Halts automation immediately when CAPTCHA/Turnstile widgets appear" };
    }
    return { allowed: true, guard: "guard-captcha-stop" };
  }
};
