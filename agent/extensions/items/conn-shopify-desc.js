export function buildPayload(params = {}) {
  return {
    connector: "conn-shopify-desc",
    name: "Shopify Product Copy",
    group: "Media",
    status: "staged",
    topic: params.topic || "Shopify Product Copy",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-shopify-desc",
  kind: "connector",
  title: "Shopify Product Copy",
  category: "media",
  description: "Formats SEO title, bullet benefits, and meta description",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
