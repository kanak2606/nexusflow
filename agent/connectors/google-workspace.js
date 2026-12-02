export function buildSheetsAppendRequest({ spreadsheetId, range, values = [] }) {
  return { service: "sheets", action: "append", spreadsheetId, range, values };
}

export function buildGmailDraft({ to, subject, body }) {
  return { service: "gmail", action: "draft", to, subject, body };
}
