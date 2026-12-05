export function filterIntegrations(items = [], query = "", group = "All") {
  const q = String(query || "").trim().toLowerCase();
  return items.filter((item) => {
    const matchesGroup = !group || group === "All" || item.group === group;
    const matchesQuery = !q || `${item.name} ${item.group} ${item.summary}`.toLowerCase().includes(q);
    return matchesGroup && matchesQuery;
  });
}
