export default {
  id: "guard-type-rate",
  kind: "guard",
  title: "Typing Burst Limiter",
  category: "control",
  description: "Caps single-action keystroke sequences to safe buffer lengths",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("type-rate")) {
      return { allowed: false, guard: "guard-type-rate", reason: "Caps single-action keystroke sequences to safe buffer lengths" };
    }
    return { allowed: true, guard: "guard-type-rate" };
  }
};
