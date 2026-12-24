export function buildPayload(params = {}) {
  return {
    connector: "conn-airtable-record",
    name: "Airtable Record Upsert",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Airtable Record Upsert",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-airtable-record",
  kind: "connector",
  title: "Airtable Record Upsert",
  category: "media",
  description: "Formats batch Airtable records payload (max 10 per call)",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
