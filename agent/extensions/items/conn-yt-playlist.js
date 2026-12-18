export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-playlist",
    name: "YouTube Playlist Sorter",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube Playlist Sorter",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-playlist",
  kind: "connector",
  title: "YouTube Playlist Sorter",
  category: "media",
  description: "Builds batch playlist item ordering payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
