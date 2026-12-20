export function buildPayload(params = {}) {
  return {
    connector: "conn-ig-story-poll",
    name: "Instagram Story Poll Pack",
    group: "Media",
    status: "staged",
    topic: params.topic || "Instagram Story Poll Pack",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-ig-story-poll",
  kind: "connector",
  title: "Instagram Story Poll Pack",
  category: "media",
  description: "Builds 3-frame Story sequence with poll question and sticker CTA",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
