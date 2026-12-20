export function buildPayload(params = {}) {
  return {
    connector: "conn-li-digest",
    name: "LinkedIn Weekly Digest",
    group: "Social",
    status: "staged",
    topic: params.topic || "LinkedIn Weekly Digest",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-li-digest",
  kind: "connector",
  title: "LinkedIn Weekly Digest",
  category: "media",
  description: "Rolls up shipped commits into a weekly founder/engineer post",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
