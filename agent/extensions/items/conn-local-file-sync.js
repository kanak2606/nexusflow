export function buildPayload(params = {}) {
  return {
    connector: "conn-local-file-sync",
    name: "Local Workspace Exporter",
    group: "Local Control",
    status: "staged",
    topic: params.topic || "Local Workspace Exporter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-local-file-sync",
  kind: "connector",
  title: "Local Workspace Exporter",
  category: "media",
  description: "Prepares safe relative-path file write manifests",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
