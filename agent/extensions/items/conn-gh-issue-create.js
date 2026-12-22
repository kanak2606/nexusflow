export function buildPayload(params = {}) {
  return {
    connector: "conn-gh-issue-create",
    name: "GitHub Issue Builder",
    group: "Developer",
    status: "staged",
    topic: params.topic || "GitHub Issue Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gh-issue-create",
  kind: "connector",
  title: "GitHub Issue Builder",
  category: "media",
  description: "Creates labeled issue payloads with repro steps and acceptance criteria",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
