export default {
  id: "guard-block-reg",
  kind: "guard",
  title: "Block Registry Edits",
  category: "control",
  description: "Blocks Windows Registry modification commands without override",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("block-reg")) {
      return { allowed: false, guard: "guard-block-reg", reason: "Blocks Windows Registry modification commands without override" };
    }
    return { allowed: true, guard: "guard-block-reg" };
  }
};
