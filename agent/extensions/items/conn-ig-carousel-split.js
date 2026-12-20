export function buildPayload(params = {}) {
  return {
    connector: "conn-ig-carousel-split",
    name: "Instagram Carousel Splitter",
    group: "Media",
    status: "staged",
    topic: params.topic || "Instagram Carousel Splitter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-ig-carousel-split",
  kind: "connector",
  title: "Instagram Carousel Splitter",
  category: "media",
  description: "Splits long captions across slide cards and main caption",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
