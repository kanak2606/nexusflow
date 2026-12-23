export function buildPayload(params = {}) {
  return {
    connector: "conn-gh-action-dispatch",
    name: "GitHub Actions Dispatch",
    group: "Developer",
    status: "staged",
    topic: params.topic || "GitHub Actions Dispatch",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gh-action-dispatch",
  kind: "connector",
  title: "GitHub Actions Dispatch",
  category: "media",
  description: "Builds workflow_dispatch JSON inputs for CI triggers",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
