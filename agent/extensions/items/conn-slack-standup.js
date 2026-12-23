export function buildPayload(params = {}) {
  return {
    connector: "conn-slack-standup",
    name: "Slack Standup Poster",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Slack Standup Poster",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-slack-standup",
  kind: "connector",
  title: "Slack Standup Poster",
  category: "media",
  description: "Formats Yesterday / Today / Blockers daily updates",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
