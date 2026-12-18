export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-tag-scorer",
    name: "YouTube Tag Scorer",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube Tag Scorer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-tag-scorer",
  kind: "connector",
  title: "YouTube Tag Scorer",
  category: "media",
  description: "Scores SEO tag density and trims payloads to YouTube's 500-char limit",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
