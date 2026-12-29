export default {
  id: "guard-submit-confirm",
  kind: "guard",
  title: "Form Final Submit Guard",
  category: "control",
  description: "Requires confirmation before pressing final form Submit buttons",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("submit-confirm")) {
      return { allowed: false, guard: "guard-submit-confirm", reason: "Requires confirmation before pressing final form Submit buttons" };
    }
    return { allowed: true, guard: "guard-submit-confirm" };
  }
};
