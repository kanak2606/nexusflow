export function buildPayload(params = {}) {
  return {
    connector: "conn-gv-folder-org",
    name: "Google Drive Organizer",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Google Drive Organizer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gv-folder-org",
  kind: "connector",
  title: "Google Drive Organizer",
  category: "media",
  description: "Plans year/month folder routing rules for exported assets",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
