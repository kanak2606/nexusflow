import fs from "node:fs";
import path from "node:path";

const DEFAULT_WORKFLOWS_FILE = path.resolve("logs", "workflows.json");

export function listSavedWorkflows(file = DEFAULT_WORKFLOWS_FILE) {
  if (!fs.existsSync(file)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveNamedWorkflow(name, workflow, file = DEFAULT_WORKFLOWS_FILE) {
  const cleanName = String(name || "").trim();
  if (!cleanName) throw new Error("Workflow name is required.");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const existing = listSavedWorkflows(file).filter((w) => w.name !== cleanName);
  const record = {
    name: cleanName,
    updatedAt: new Date().toISOString(),
    nodes: workflow?.nodes || [],
    edges: workflow?.edges || []
  };
  existing.unshift(record);
  fs.writeFileSync(file, JSON.stringify(existing.slice(0, 30), null, 2), "utf8");
  return record;
}
