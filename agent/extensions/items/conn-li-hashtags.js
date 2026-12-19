export function buildPayload(params = {}) {
  return {
    connector: "conn-li-hashtags",
    name: "LinkedIn Hashtag Optimizer",
    group: "Social",
    status: "staged",
    topic: params.topic || "LinkedIn Hashtag Optimizer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-li-hashtags",
  kind: "connector",
  title: "LinkedIn Hashtag Optimizer",
  category: "media",
  description: "Selects 3-5 niche hashtags without spam over-tagging",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
