import fs from "node:fs";
import path from "node:path";

const HISTORY_FILE = path.resolve("logs", "run-history.json");

export function saveRunRecord(record) {
  fs.mkdirSync(path.dirname(HISTORY_FILE), { recursive: true });
  const existing = fs.existsSync(HISTORY_FILE) ? JSON.parse(fs.readFileSync(HISTORY_FILE, "utf8")) : [];
  existing.push({ ...record, savedAt: new Date().toISOString() });
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(existing.slice(-100), null, 2));
}
