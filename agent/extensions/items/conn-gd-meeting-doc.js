export function buildPayload(params = {}) {
  return {
    connector: "conn-gd-meeting-doc",
    name: "Google Docs Meeting Notes",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Google Docs Meeting Notes",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gd-meeting-doc",
  kind: "connector",
  title: "Google Docs Meeting Notes",
  category: "media",
  description: "Formats attendees, agenda, decisions, and action table",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
