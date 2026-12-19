export function buildPayload(params = {}) {
  return {
    connector: "conn-li-comment-cta",
    name: "LinkedIn Engagement Prompt",
    group: "Social",
    status: "staged",
    topic: params.topic || "LinkedIn Engagement Prompt",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-li-comment-cta",
  kind: "connector",
  title: "LinkedIn Engagement Prompt",
  category: "media",
  description: "Generates high-signal discussion prompts for first-hour comments",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
