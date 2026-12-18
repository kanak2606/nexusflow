export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-chapters",
    name: "YouTube Chapters Builder",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube Chapters Builder",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-chapters",
  kind: "connector",
  title: "YouTube Chapters Builder",
  category: "media",
  description: "Formats clickable 00:00 chapter timestamps from storyboard cues",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
