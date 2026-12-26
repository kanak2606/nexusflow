export function buildPayload(params = {}) {
  return {
    connector: "conn-redis-cache-key",
    name: "Redis Cache Key Builder",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Redis Cache Key Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-redis-cache-key",
  kind: "connector",
  title: "Redis Cache Key Builder",
  category: "media",
  description: "Builds namespaced cache keys with explicit TTL policies",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
