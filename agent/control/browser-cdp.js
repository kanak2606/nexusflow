export function buildCdpEndpoint(port = 9222, host = "127.0.0.1") {
  return `http://${host}:${Number(port) || 9222}/json/version`;
}

export async function checkChromeCdp(port = 9222) {
  try {
    const res = await fetch(buildCdpEndpoint(port));
    return { connected: res.ok, status: res.status };
  } catch (err) {
    return { connected: false, error: err.message };
  }
}
