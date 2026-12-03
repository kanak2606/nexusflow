import fs from "node:fs";
import path from "node:path";

const DEFAULT_SETTINGS_PATH = path.resolve("logs", "settings.json");

export const DEFAULT_SETTINGS = {
  theme: "dark",
  cdpPort: "9222",
  confirmDesktop: true,
  geminiBinary: "gemini"
};

export function sanitizeSettings(input = {}) {
  const portNum = Number(input.cdpPort);
  const cdpPort = Number.isInteger(portNum) && portNum > 0 && portNum <= 65535
    ? String(portNum)
    : DEFAULT_SETTINGS.cdpPort;

  const theme = input.theme === "light" ? "light" : "dark";
  const confirmDesktop = typeof input.confirmDesktop === "boolean"
    ? input.confirmDesktop
    : DEFAULT_SETTINGS.confirmDesktop;
  const geminiBinary = typeof input.geminiBinary === "string" && input.geminiBinary.trim()
    ? input.geminiBinary.trim()
    : DEFAULT_SETTINGS.geminiBinary;

  return { theme, cdpPort, confirmDesktop, geminiBinary };
}

export function loadSettings(settingsPath = DEFAULT_SETTINGS_PATH) {
  if (!fs.existsSync(settingsPath)) return { ...DEFAULT_SETTINGS };
  try {
    const parsed = JSON.parse(fs.readFileSync(settingsPath, "utf8"));
    return sanitizeSettings({ ...DEFAULT_SETTINGS, ...parsed });
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(next = {}, settingsPath = DEFAULT_SETTINGS_PATH) {
  fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
  const current = loadSettings(settingsPath);
  const merged = sanitizeSettings({ ...current, ...next });
  fs.writeFileSync(settingsPath, JSON.stringify(merged, null, 2), "utf8");
  return merged;
}
