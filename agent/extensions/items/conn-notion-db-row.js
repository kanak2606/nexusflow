export function buildPayload(params = {}) {
  return {
    connector: "conn-notion-db-row",
    name: "Notion Database Row",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Notion Database Row",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-notion-db-row",
  kind: "connector",
  title: "Notion Database Row",
  category: "media",
  description: "Maps workflow fields into Notion database property schemas",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
