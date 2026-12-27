export function buildPayload(params = {}) {
  return {
    connector: "conn-zendesk-reply",
    name: "Zendesk Reply Drafter",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Zendesk Reply Drafter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-zendesk-reply",
  kind: "connector",
  title: "Zendesk Reply Drafter",
  category: "media",
  description: "Formats empathetic public/internal ticket reply payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
