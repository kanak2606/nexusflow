export function buildPayload(params = {}) {
  return {
    connector: "conn-whatsapp-tpl",
    name: "WhatsApp Template Payload",
    group: "Social",
    status: "staged",
    topic: params.topic || "WhatsApp Template Payload",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-whatsapp-tpl",
  kind: "connector",
  title: "WhatsApp Template Payload",
  category: "media",
  description: "Builds structured template parameter payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
