export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-captions-srt",
    name: "YouTube SRT Exporter",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube SRT Exporter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-captions-srt",
  kind: "connector",
  title: "YouTube SRT Exporter",
  category: "media",
  description: "Converts timed scene lines into valid .srt subtitle blocks",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
