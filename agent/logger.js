export function formatLogEntry(level = "info", scope = "runner", message = "") {
  return `[${new Date().toISOString()}] [${String(level).toUpperCase()}] [${scope}] ${message}`;
}
