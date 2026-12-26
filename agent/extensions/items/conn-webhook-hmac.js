export function buildPayload(params = {}) {
  return {
    connector: "conn-webhook-hmac",
    name: "Webhook HMAC Signer",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Webhook HMAC Signer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-webhook-hmac",
  kind: "connector",
  title: "Webhook HMAC Signer",
  category: "media",
  description: "Computes X-NexusFlow-Signature SHA-256 verification headers",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
