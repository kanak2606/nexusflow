export function buildPayload(params = {}) {
  return {
    connector: "conn-x-thread-post",
    name: "X / Twitter Thread Builder",
    group: "Social",
    status: "staged",
    topic: params.topic || "X / Twitter Thread Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-x-thread-post",
  kind: "connector",
  title: "X / Twitter Thread Builder",
  category: "media",
  description: "Formats numbered post arrays with character budget checks",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
