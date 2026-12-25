export function buildPayload(params = {}) {
  return {
    connector: "conn-vercel-deploy",
    name: "Vercel Deploy Hook",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Vercel Deploy Hook",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-vercel-deploy",
  kind: "connector",
  title: "Vercel Deploy Hook",
  category: "media",
  description: "Builds authenticated deploy-hook trigger metadata",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
