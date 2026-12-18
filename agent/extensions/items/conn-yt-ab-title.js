export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-ab-title",
    name: "YouTube Title A/B Tester",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube Title A/B Tester",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-ab-title",
  kind: "connector",
  title: "YouTube Title A/B Tester",
  category: "media",
  description: "Generates 3 title variants scored by clarity and hook strength",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
