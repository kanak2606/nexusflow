export function buildPayload(params = {}) {
  return {
    connector: "conn-sentry-triage",
    name: "Sentry Alert Summarizer",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Sentry Alert Summarizer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-sentry-triage",
  kind: "connector",
  title: "Sentry Alert Summarizer",
  category: "media",
  description: "Extracts stack frame culprit, release tag, and event count",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
