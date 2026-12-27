export function buildPayload(params = {}) {
  return {
    connector: "conn-substack-note",
    name: "Substack Note Formatter",
    group: "Media",
    status: "staged",
    topic: params.topic || "Substack Note Formatter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-substack-note",
  kind: "connector",
  title: "Substack Note Formatter",
  category: "media",
  description: "Formats concise reader notes and restack callouts",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
