import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ITEMS_DIR = path.join(__dirname, "items");

let cachedExtensions = null;

export async function loadExtensions({ forceReload = false } = {}) {
  if (cachedExtensions && !forceReload) return cachedExtensions;
  const loaded = [];
  if (fs.existsSync(ITEMS_DIR)) {
    const files = fs.readdirSync(ITEMS_DIR).filter((f) => f.endsWith(".js")).sort();
    for (const file of files) {
      const mod = await import(pathToFileURL(path.join(ITEMS_DIR, file)).href);
      if (mod?.default) loaded.push(mod.default);
      else if (mod?.extension) loaded.push(mod.extension);
    }
  }
  cachedExtensions = loaded;
  return loaded;
}

export async function runExtensionProcessor(type, payload) {
  const extensions = await loadExtensions();
  const match = extensions.find((ext) => ext.kind === "processor" && ext.id === type && typeof ext.run === "function");
  if (!match) return null;
  return match.run(payload);
}

export async function runExtensionPreview(connectorId, params = {}) {
  const extensions = await loadExtensions();
  const match = extensions.find((ext) => ext.kind === "connector" && ext.id === connectorId && typeof ext.preview === "function");
  if (!match) return null;
  return { connector: connectorId, payload: await match.preview(params) };
}

export async function evaluateExtensionGuards(action, context = {}) {
  const extensions = await loadExtensions();
  const guards = extensions.filter((ext) => ext.kind === "guard" && typeof ext.evaluate === "function");
  for (const guard of guards) {
    const verdict = await guard.evaluate(action, context);
    if (verdict && verdict.allowed === false) return verdict;
  }
  return { allowed: true };
}

export async function listExtensionCatalog() {
  const extensions = await loadExtensions();
  return extensions.map(({ id, kind, title, category, description }) => ({
    id,
    kind,
    title: title || id,
    category: category || "action",
    description: description || ""
  }));
}
