export function buildPayload(params = {}) {
  return {
    connector: "conn-gh-release-gen",
    name: "GitHub Release Drafter",
    group: "Developer",
    status: "staged",
    topic: params.topic || "GitHub Release Drafter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gh-release-gen",
  kind: "connector",
  title: "GitHub Release Drafter",
  category: "media",
  description: "Builds tag, release title, and changelog notes payload",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
