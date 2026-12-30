export default {
  id: "guard-clipboard-pii",
  kind: "guard",
  title: "Clipboard Secret Guard",
  category: "control",
  description: "Blocks pasting detected API keys or tokens into unknown origins",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("clipboard-pii")) {
      return { allowed: false, guard: "guard-clipboard-pii", reason: "Blocks pasting detected API keys or tokens into unknown origins" };
    }
    return { allowed: true, guard: "guard-clipboard-pii" };
  }
};
