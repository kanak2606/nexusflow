export function buildPayload(params = {}) {
  return {
    connector: "conn-pg-query-plan",
    name: "Postgres Query Parameterizer",
    group: "Developer",
    status: "staged",
    topic: params.topic || "Postgres Query Parameterizer",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-pg-query-plan",
  kind: "connector",
  title: "Postgres Query Parameterizer",
  category: "media",
  description: "Converts filter criteria into parameterized $1/$2 SQL queries",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
