export function buildPayload(params = {}) {
  return {
    connector: "conn-ig-reel-cover",
    name: "Instagram Reel Cover Text",
    group: "Media",
    status: "staged",
    topic: params.topic || "Instagram Reel Cover Text",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-ig-reel-cover",
  kind: "connector",
  title: "Instagram Reel Cover Text",
  category: "media",
  description: "Creates punchy 4-word Reel cover overlays and safe zones",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
