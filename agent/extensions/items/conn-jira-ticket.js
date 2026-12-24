export function buildPayload(params = {}) {
  return {
    connector: "conn-jira-ticket",
    name: "Jira Ticket Formatter",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Jira Ticket Formatter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-jira-ticket",
  kind: "connector",
  title: "Jira Ticket Formatter",
  category: "media",
  description: "Builds Jira ADF description and issue type payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
