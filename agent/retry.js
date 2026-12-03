export async function withRetry(fn, { retries = 0, delayMs = 250 } = {}) {
  let lastErr;
  const maxRetries = Math.max(0, Math.min(5, Number(retries) || 0));
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastErr = err;
      if (attempt < maxRetries && delayMs > 0) {
        await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
      }
    }
  }
  throw lastErr;
}
