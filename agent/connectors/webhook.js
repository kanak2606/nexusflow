export function validateWebhookUrl(url = "") {
  try {
    const parsed = new URL(String(url));
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { valid: false, reason: "Webhook URL must use http or https" };
    }
    return { valid: true, url: parsed.toString() };
  } catch {
    return { valid: false, reason: "Invalid webhook URL" };
  }
}

export async function sendWebhook(url, payload, { dryRun = false } = {}) {
  const check = validateWebhookUrl(url);
  if (!check.valid) return { ok: false, status: 400, error: check.reason };
  if (dryRun) {
    return { ok: true, status: 200, dryRun: true, url: check.url, payload };
  }
  const res = await fetch(check.url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return { ok: res.ok, status: res.status };
}
