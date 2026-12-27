export function buildPayload(params = {}) {
  return {
    connector: "conn-desktop-notify",
    name: "Desktop Toast Notifier",
    group: "Local Control",
    status: "staged",
    topic: params.topic || "Desktop Toast Notifier",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-desktop-notify",
  kind: "connector",
  title: "Desktop Toast Notifier",
  category: "media",
  description: "Builds non-blocking OS notification title/body payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
