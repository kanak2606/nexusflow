export function buildPayload(params = {}) {
  return {
    connector: "conn-stripe-summary",
    name: "Stripe Event Formatter",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Stripe Event Formatter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-stripe-summary",
  kind: "connector",
  title: "Stripe Event Formatter",
  category: "media",
  description: "Summarizes invoice.paid and subscription webhook events",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
