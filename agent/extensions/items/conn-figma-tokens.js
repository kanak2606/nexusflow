export function buildPayload(params = {}) {
  return {
    connector: "conn-figma-tokens",
    name: "Figma Token Syncer",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Figma Token Syncer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-figma-tokens",
  kind: "connector",
  title: "Figma Token Syncer",
  category: "media",
  description: "Maps Figma color/spacing variables into CSS custom properties",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
