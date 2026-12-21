export function buildPayload(params = {}) {
  return {
    connector: "conn-gd-outline",
    name: "Google Docs Outline",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Google Docs Outline",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gd-outline",
  kind: "connector",
  title: "Google Docs Outline",
  category: "media",
  description: "Creates structured Docs heading hierarchy and summary callout",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
