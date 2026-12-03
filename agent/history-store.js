import fs from "node:fs";
import path from "node:path";

const DEFAULT_HISTORY_FILE = path.resolve("logs", "run-history.json");

export function saveRunRecord(record, historyFile = DEFAULT_HISTORY_FILE) {
  fs.mkdirSync(path.dirname(historyFile), { recursive: true });
  const existing = listRunRecords(100, historyFile).reverse();
  const entry = { ...record, savedAt: new Date().toISOString() };
  existing.push(entry);
  fs.writeFileSync(historyFile, JSON.stringify(existing.slice(-100), null, 2), "utf8");
  return entry;
}

export function listRunRecords(limit = 20, historyFile = DEFAULT_HISTORY_FILE) {
  if (!fs.existsSync(historyFile)) return [];
  try {
    const raw = fs.readFileSync(historyFile, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(-limit).reverse();
  } catch {
    return [];
  }
}

export function clearRunRecords(historyFile = DEFAULT_HISTORY_FILE) {
  if (fs.existsSync(historyFile)) {
    fs.writeFileSync(historyFile, "[]", "utf8");
  }
}
