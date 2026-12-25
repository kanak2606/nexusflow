export function buildPayload(params = {}) {
  return {
    connector: "conn-cf-kv-sync",
    name: "Cloudflare KV Batch",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Cloudflare KV Batch",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-cf-kv-sync",
  kind: "connector",
  title: "Cloudflare KV Batch",
  category: "media",
  description: "Formats bulk key-value write payloads with TTL metadata",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
