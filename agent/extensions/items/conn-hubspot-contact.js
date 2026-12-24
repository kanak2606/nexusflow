export function buildPayload(params = {}) {
  return {
    connector: "conn-hubspot-contact",
    name: "HubSpot Contact Sync",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "HubSpot Contact Sync",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-hubspot-contact",
  kind: "connector",
  title: "HubSpot Contact Sync",
  category: "media",
  description: "Builds CRM contact property upsert payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
