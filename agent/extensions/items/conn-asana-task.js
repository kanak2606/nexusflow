export function buildPayload(params = {}) {
  return {
    connector: "conn-asana-task",
    name: "Asana Task Connector",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Asana Task Connector",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-asana-task",
  kind: "connector",
  title: "Asana Task Connector",
  category: "media",
  description: "Builds task assignee, due_on, and project membership payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
