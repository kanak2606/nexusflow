export function buildPayload(params = {}) {
  return {
    connector: "conn-yt-slot-picker",
    name: "YouTube Upload Slot Picker",
    group: "Media",
    status: "staged",
    topic: params.topic || "YouTube Upload Slot Picker",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-yt-slot-picker",
  kind: "connector",
  title: "YouTube Upload Slot Picker",
  category: "media",
  description: "Assigns next available daily upload slot (9 AM, 12 PM, 3 PM, 6 PM, 9 PM)",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
