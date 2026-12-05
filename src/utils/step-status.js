export function mapJobStepsToStatus(steps = []) {
  const map = {};
  for (const step of Array.isArray(steps) ? steps : []) {
    if (step?.id) map[step.id] = step.status || "ok";
  }
  return map;
}
