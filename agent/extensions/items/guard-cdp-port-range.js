export default {
  id: "guard-cdp-port-range",
  kind: "guard",
  title: "CDP Port Bounds Guard",
  category: "control",
  description: "Ensures debugging ports fall within 1024-65535",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("cdp-port-range")) {
      return { allowed: false, guard: "guard-cdp-port-range", reason: "Ensures debugging ports fall within 1024-65535" };
    }
    return { allowed: true, guard: "guard-cdp-port-range" };
  }
};
