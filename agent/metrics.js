export function computeRunMetrics(records = []) {
  const list = Array.isArray(records) ? records : [];
  const totalRuns = list.length;
  const dryRuns = list.filter((r) => r.dryRun).length;
  const completed = list.filter((r) => r.status === "completed").length;
  const totalNodes = list.reduce((acc, r) => acc + (Number(r.nodeCount) || 0), 0);
  return {
    totalRuns,
    dryRuns,
    liveRuns: totalRuns - dryRuns,
    completionRate: totalRuns ? Math.round((completed / totalRuns) * 100) : 100,
    avgNodes: totalRuns ? Number((totalNodes / totalRuns).toFixed(1)) : 0
  };
}
