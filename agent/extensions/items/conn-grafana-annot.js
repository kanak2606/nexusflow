export function buildPayload(params = {}) {
  return {
    connector: "conn-grafana-annot",
    name: "Grafana Annotation Hook",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Grafana Annotation Hook",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-grafana-annot",
  kind: "connector",
  title: "Grafana Annotation Hook",
  category: "media",
  description: "Creates deployment annotation timestamps and tags",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
