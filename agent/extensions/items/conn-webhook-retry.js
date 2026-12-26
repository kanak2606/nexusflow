export function buildPayload(params = {}) {
  return {
    connector: "conn-webhook-retry",
    name: "Webhook Dead-Letter Queue",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Webhook Dead-Letter Queue",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-webhook-retry",
  kind: "connector",
  title: "Webhook Dead-Letter Queue",
  category: "media",
  description: "Packages failed webhook deliveries with exponential retry metadata",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
