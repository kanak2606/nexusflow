export function interpolatePrompt(template, context = {}) {
  return String(template || "").replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key) => {
    const parts = key.split(".");
    let value = context;
    for (const part of parts) {
      if (value == null || typeof value !== "object") return "";
      value = value[part];
    }
    return value == null ? "" : String(value);
  });
}
