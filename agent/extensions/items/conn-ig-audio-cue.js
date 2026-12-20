export function buildPayload(params = {}) {
  return {
    connector: "conn-ig-audio-cue",
    name: "Instagram Audio Beat Marker",
    group: "Media",
    status: "staged",
    topic: params.topic || "Instagram Audio Beat Marker",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-ig-audio-cue",
  kind: "connector",
  title: "Instagram Audio Beat Marker",
  category: "media",
  description: "Maps transition beat markers to visual cut timestamps",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
