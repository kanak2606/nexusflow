export default {
  id: "guard-origin-auth",
  kind: "guard",
  title: "Pause On Login Screens",
  category: "control",
  description: "Requires human takeover when an OAuth/login form is detected",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("origin-auth")) {
      return { allowed: false, guard: "guard-origin-auth", reason: "Requires human takeover when an OAuth/login form is detected" };
    }
    return { allowed: true, guard: "guard-origin-auth" };
  }
};
