export function buildPayload(params = {}) {
  return {
    connector: "conn-gc-focus-block",
    name: "Calendar Focus Blocker",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Calendar Focus Blocker",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gc-focus-block",
  kind: "connector",
  title: "Calendar Focus Blocker",
  category: "media",
  description: "Schedules uninterrupted deep-work blocks around meetings",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
