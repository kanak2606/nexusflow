export function buildPayload(params = {}) {
  return {
    connector: "conn-gc-event-prep",
    name: "Google Calendar Event",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Google Calendar Event",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gc-event-prep",
  kind: "connector",
  title: "Google Calendar Event",
  category: "media",
  description: "Builds Calendar event JSON with reminders and Meet link flag",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
