export function buildPayload(params = {}) {
  return {
    connector: "conn-medium-story",
    name: "Medium Story Draft",
    group: "Media",
    status: "staged",
    topic: params.topic || "Medium Story Draft",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-medium-story",
  kind: "connector",
  title: "Medium Story Draft",
  category: "media",
  description: "Builds canonical URL, tags (max 5), and Markdown draft payload",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
