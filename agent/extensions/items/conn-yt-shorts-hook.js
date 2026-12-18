export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-shorts-hook",
    name: "YouTube Shorts Hook",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube Shorts Hook",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-shorts-hook",
  kind: "connector",
  title: "YouTube Shorts Hook",
  category: "media",
  description: "Drafts 3-second opening hooks and retention cues for vertical Shorts",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
