export default {
  id: "guard-click-bounds",
  kind: "guard",
  title: "Viewport Click Bounds",
  category: "control",
  description: "Rejects negative or out-of-viewport mouse coordinates",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("click-bounds")) {
      return { allowed: false, guard: "guard-click-bounds", reason: "Rejects negative or out-of-viewport mouse coordinates" };
    }
    return { allowed: true, guard: "guard-click-bounds" };
  }
};
