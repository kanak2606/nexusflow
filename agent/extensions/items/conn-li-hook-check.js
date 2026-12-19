export function buildPayload(params = {}) {
  return {
    connector: "conn-li-hook-check",
    name: "LinkedIn Hook Analyzer",
    group: "Social",
    status: "staged",
    topic: params.topic || "LinkedIn Hook Analyzer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-li-hook-check",
  kind: "connector",
  title: "LinkedIn Hook Analyzer",
  category: "media",
  description: "Checks first-2-lines fold truncation before 'see more'",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
