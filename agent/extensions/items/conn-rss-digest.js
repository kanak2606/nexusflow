export function buildPayload(params = {}) {
  return {
    connector: "conn-rss-digest",
    name: "RSS Feed Digest",
    group: "Media",
    status: "staged",
    topic: params.topic || "RSS Feed Digest",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-rss-digest",
  kind: "connector",
  title: "RSS Feed Digest",
  category: "media",
  description: "Normalizes RSS/Atom items into concise link+summary bullets",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
