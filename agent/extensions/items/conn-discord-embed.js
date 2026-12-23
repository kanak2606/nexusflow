export function buildPayload(params = {}) {
  return {
    connector: "conn-discord-embed",
    name: "Discord Embed Builder",
    group: "Social",
    status: "staged",
    topic: params.topic || "Discord Embed Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-discord-embed",
  kind: "connector",
  title: "Discord Embed Builder",
  category: "media",
  description: "Creates color-coded Discord webhook embed objects",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
