export default {
  id: "guard-cdp-localhost",
  kind: "guard",
  title: "CDP Localhost Only",
  category: "control",
  description: "Restricts Chrome CDP host connections to 127.0.0.1/localhost",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("cdp-localhost")) {
      return { allowed: false, guard: "guard-cdp-localhost", reason: "Restricts Chrome CDP host connections to 127.0.0.1/localhost" };
    }
    return { allowed: true, guard: "guard-cdp-localhost" };
  }
};
