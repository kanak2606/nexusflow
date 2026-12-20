export function buildPayload(params = {}) {
  return {
    connector: "conn-ig-bio-utm",
    name: "Instagram Bio Link Tracker",
    group: "Media",
    status: "staged",
    topic: params.topic || "Instagram Bio Link Tracker",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-ig-bio-utm",
  kind: "connector",
  title: "Instagram Bio Link Tracker",
  category: "media",
  description: "Attaches campaign UTM parameters for link-in-bio attribution",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
