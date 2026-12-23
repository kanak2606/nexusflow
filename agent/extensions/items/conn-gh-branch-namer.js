export function buildPayload(params = {}) {
  return {
    connector: "conn-gh-branch-namer",
    name: "GitHub Branch Namer",
    group: "Developer",
    status: "staged",
    topic: params.topic || "GitHub Branch Namer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gh-branch-namer",
  kind: "connector",
  title: "GitHub Branch Namer",
  category: "media",
  description: "Generates clean feat/<issue>-<slug> branch names",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
