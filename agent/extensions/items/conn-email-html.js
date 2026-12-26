export function buildPayload(params = {}) {
  return {
    connector: "conn-email-html",
    name: "HTML Digest Builder",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "HTML Digest Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-email-html",
  kind: "connector",
  title: "HTML Digest Builder",
  category: "media",
  description: "Renders clean responsive plaintext+HTML digest emails",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
