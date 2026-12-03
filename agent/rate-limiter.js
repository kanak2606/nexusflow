export function createRateLimiter({ maxPerMinute = 60 } = {}) {
  const timestamps = [];
  return function checkLimit(now = Date.now()) {
    while (timestamps.length && now - timestamps[0] > 60_000) {
      timestamps.shift();
    }
    if (timestamps.length >= maxPerMinute) {
      return { allowed: false, remaining: 0 };
    }
    timestamps.push(now);
    return { allowed: true, remaining: maxPerMinute - timestamps.length };
  };
}
