export default {
  id: "guard-download-dir",
  kind: "guard",
  title: "Download Sandbox Guard",
  category: "control",
  description: "Confines browser downloads inside workspace/artifacts folder",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("download-dir")) {
      return { allowed: false, guard: "guard-download-dir", reason: "Confines browser downloads inside workspace/artifacts folder" };
    }
    return { allowed: true, guard: "guard-download-dir" };
  }
};
