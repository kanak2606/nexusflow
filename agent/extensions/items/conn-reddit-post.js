export function buildPayload(params = {}) {
  return {
    connector: "conn-reddit-post",
    name: "Reddit Markdown Formatter",
    group: "Social",
    status: "staged",
    topic: params.topic || "Reddit Markdown Formatter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-reddit-post",
  kind: "connector",
  title: "Reddit Markdown Formatter",
  category: "media",
  description: "Structures TL;DR + body + flair metadata for community posts",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
