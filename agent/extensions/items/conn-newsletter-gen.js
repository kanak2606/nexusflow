export function buildPayload(params = {}) {
  return {
    connector: "conn-newsletter-gen",
    name: "Newsletter Issue Builder",
    group: "Media",
    status: "staged",
    topic: params.topic || "Newsletter Issue Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-newsletter-gen",
  kind: "connector",
  title: "Newsletter Issue Builder",
  category: "media",
  description: "Assembles curated intro, 3 links, and sponsor/CTA slot",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
