export function buildPayload(params = {}) {
  return {
    connector: "conn-li-bio-sync",
    name: "LinkedIn Headline Syncer",
    group: "Social",
    status: "staged",
    topic: params.topic || "LinkedIn Headline Syncer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-li-bio-sync",
  kind: "connector",
  title: "LinkedIn Headline Syncer",
  category: "media",
  description: "Formats role, stack, and proof points within 220 characters",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
