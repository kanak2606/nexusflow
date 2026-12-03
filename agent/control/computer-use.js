const BLOCKED_ACTIONS = new Set(["format_disk", "delete_system_files"]);

export function evaluateDesktopAction(action, { requireConfirmation = true } = {}) {
  if (BLOCKED_ACTIONS.has(action?.type)) {
    return { allowed: false, reason: "Blocked destructive action" };
  }
  return { allowed: true, needsConfirmation: Boolean(requireConfirmation) };
}
