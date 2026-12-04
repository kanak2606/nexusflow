export function resolveStudioShortcut(event) {
  const tag = String(event?.target?.tagName || "").toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return null;

  const ctrl = Boolean(event.ctrlKey || event.metaKey);
  const key = String(event.key || "").toLowerCase();

  if (key === "delete" || key === "backspace") return "delete";
  if (ctrl && key === "z" && !event.shiftKey) return "undo";
  if (ctrl && (key === "y" || (key === "z" && event.shiftKey))) return "redo";
  if (ctrl && key === "d") return "duplicate";
  return null;
}
