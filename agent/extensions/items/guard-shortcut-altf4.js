export default {
  id: "guard-shortcut-altf4",
  kind: "guard",
  title: "Block Alt+F4 Close",
  category: "control",
  description: "Prevents accidental termination of active desktop windows",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("shortcut-altf4")) {
      return { allowed: false, guard: "guard-shortcut-altf4", reason: "Prevents accidental termination of active desktop windows" };
    }
    return { allowed: true, guard: "guard-shortcut-altf4" };
  }
};
