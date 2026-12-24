export function buildPayload(params = {}) {
  return {
    connector: "conn-linear-issue",
    name: "Linear Issue Connector",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Linear Issue Connector",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-linear-issue",
  kind: "connector",
  title: "Linear Issue Connector",
  category: "media",
  description: "Builds Linear GraphQL issue mutation payloads with priority",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
