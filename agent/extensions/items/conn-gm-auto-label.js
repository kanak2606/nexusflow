export function buildPayload(params = {}) {
  return {
    connector: "conn-gm-auto-label",
    name: "Gmail Auto-Label Rules",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Gmail Auto-Label Rules",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gm-auto-label",
  kind: "connector",
  title: "Gmail Auto-Label Rules",
  category: "media",
  description: "Assigns Inbox labels (Receipts, Leads, Urgent, Newsletters)",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
