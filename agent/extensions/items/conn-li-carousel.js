export function buildPayload(params = {}) {
  return {
    connector: "conn-li-carousel",
    name: "LinkedIn Carousel Outliner",
    group: "Social",
    status: "staged",
    topic: params.topic || "LinkedIn Carousel Outliner",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-li-carousel",
  kind: "connector",
  title: "LinkedIn Carousel Outliner",
  category: "media",
  description: "Structures 6-slide LinkedIn PDF carousel copy with cover hook",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
