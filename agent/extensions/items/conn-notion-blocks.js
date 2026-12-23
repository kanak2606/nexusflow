export function buildPayload(params = {}) {
  return {
    connector: "conn-notion-blocks",
    name: "Notion Page Block Builder",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Notion Page Block Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-notion-blocks",
  kind: "connector",
  title: "Notion Page Block Builder",
  category: "media",
  description: "Builds Notion API heading, callout, and to-do block payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
