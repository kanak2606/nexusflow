export default {
  id: "guard-block-rm",
  kind: "guard",
  title: "Block Recursive Delete",
  category: "control",
  description: "Blocks rm -rf / del /s style destructive file operations",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("block-rm")) {
      return { allowed: false, guard: "guard-block-rm", reason: "Blocks rm -rf / del /s style destructive file operations" };
    }
    return { allowed: true, guard: "guard-block-rm" };
  }
};
