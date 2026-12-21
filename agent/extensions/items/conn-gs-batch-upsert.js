export function buildPayload(params = {}) {
  return {
    connector: "conn-gs-batch-upsert",
    name: "Sheets Batch Upsert",
    group: "Productivity",
    status: "staged",
    topic: params.topic || "Sheets Batch Upsert",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-gs-batch-upsert",
  kind: "connector",
  title: "Sheets Batch Upsert",
  category: "media",
  description: "Builds idempotent row-update payloads keyed by ID column",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
