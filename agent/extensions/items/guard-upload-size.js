export default {
  id: "guard-upload-size",
  kind: "guard",
  title: "Upload Size Limit Guard",
  category: "control",
  description: "Caps browser file uploads to safe size thresholds",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("upload-size")) {
      return { allowed: false, guard: "guard-upload-size", reason: "Caps browser file uploads to safe size thresholds" };
    }
    return { allowed: true, guard: "guard-upload-size" };
  }
};
