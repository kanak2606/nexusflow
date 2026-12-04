export function validateCron(expr = "") {
  const clean = String(expr).replace(/^cron:\s*/i, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length !== 5) return { valid: false, parts: [], summary: "Expected 5 cron fields" };
  return { valid: true, parts, summary: describeCron(clean) };
}

export function describeCron(expr = "") {
  const clean = String(expr).replace(/^cron:\s*/i, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length !== 5) return "Invalid cron expression";
  const [min, hour, dom, mon, dow] = parts;
  if (min.startsWith("*/") && hour === "*") return `Every ${min.slice(2)} minutes`;
  if (min === "0" && hour.startsWith("*/")) return `Every ${hour.slice(2)} hours`;
  if (dom === "*" && mon === "*" && dow === "*" && /^\d+$/.test(hour) && /^\d+$/.test(min)) {
    return `Daily at ${hour.padStart(2, "0")}:${min.padStart(2, "0")}`;
  }
  if (dow === "1-5" && /^\d+$/.test(hour) && /^\d+$/.test(min)) {
    return `Weekdays at ${hour.padStart(2, "0")}:${min.padStart(2, "0")}`;
  }
  return `Schedule (${parts.join(" ")})`;
}
