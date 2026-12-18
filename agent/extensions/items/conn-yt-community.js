export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-community",
    name: "YouTube Community Post",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube Community Post",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-community",
  kind: "connector",
  title: "YouTube Community Post",
  category: "media",
  description: "Formats poll and image-update payloads for the Community tab",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
