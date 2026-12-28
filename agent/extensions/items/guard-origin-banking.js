export default {
  id: "guard-origin-banking",
  kind: "guard",
  title: "Block Banking Origins",
  category: "control",
  description: "Prevents automated clicks on sensitive financial/banking domains",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("origin-banking")) {
      return { allowed: false, guard: "guard-origin-banking", reason: "Prevents automated clicks on sensitive financial/banking domains" };
    }
    return { allowed: true, guard: "guard-origin-banking" };
  }
};
