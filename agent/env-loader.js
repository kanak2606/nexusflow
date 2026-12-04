import fs from "node:fs";

export function loadEnvFile(filePath = ".env") {
  if (!fs.existsSync(filePath)) return {};
  const parsed = {};
  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx > 0) {
      parsed[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
    }
  }
  return parsed;
}

export function summarizeEnvKeys(filePath = ".env") {
  const entries = loadEnvFile(filePath);
  return Object.keys(entries).map((key) => ({ key, configured: Boolean(entries[key]) }));
}
