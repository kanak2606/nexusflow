export function buildPayload(params = {}) {
  return {
    connector: "conn-podcast-notes",
    name: "Podcast Show Notes",
    group: "Media",
    status: "staged",
    topic: params.topic || "Podcast Show Notes",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-podcast-notes",
  kind: "connector",
  title: "Podcast Show Notes",
  category: "media",
  description: "Formats guest bio, key timestamps, and resource links",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
