export function buildPayload(params = {}) {
  return {
    connector: "conn-telegram-bot",
    name: "Telegram Bot Message",
    group: "Social",
    status: "staged",
    topic: params.topic || "Telegram Bot Message",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-telegram-bot",
  kind: "connector",
  title: "Telegram Bot Message",
  category: "media",
  description: "Formats MarkdownV2-safe Telegram channel broadcast payloads",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
