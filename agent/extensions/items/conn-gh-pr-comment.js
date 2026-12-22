export function buildPayload(params = {}) {
  return {
    connector: "conn-gh-pr-comment",
    name: "GitHub PR Review Note",
    group: "Developer",
    status: "staged",
    topic: params.topic || "GitHub PR Review Note",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gh-pr-comment",
  kind: "connector",
  title: "GitHub PR Review Note",
  category: "media",
  description: "Formats inline review feedback and verification summary",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
