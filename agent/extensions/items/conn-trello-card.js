export function buildPayload(params = {}) {
  return {
    connector: "conn-trello-card",
    name: "Trello Card Builder",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Trello Card Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-trello-card",
  kind: "connector",
  title: "Trello Card Builder",
  category: "media",
  description: "Creates list card payloads with labels and checklists",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
