export function buildPayload(params = {}) {
  return {
    connector: "conn-gm-thread-sum",
    name: "Gmail Thread Summarizer",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Gmail Thread Summarizer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gm-thread-sum",
  kind: "connector",
  title: "Gmail Thread Summarizer",
  category: "media",
  description: "Condenses email threads into key decisions and open asks",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
