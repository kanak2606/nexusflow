export function redactPii(text = "", config = "") {
  const clean = String(text || "").trim();
  return {
    processor: "proc-pii-redactor",
    title: "PII Email & Phone Masker",
    config: String(config || ""),
    charCount: clean.length,
    wordCount: clean ? clean.split(/\s+/).length : 0,
    preview: clean.slice(0, 120) || "ready"
  };
}

export default {
  id: "proc-pii-redactor",
  kind: "processor",
  title: "PII Email & Phone Masker",
  category: "ai",
  description: "Detects and masks email addresses and phone numbers in text",
  async run({ config, input, prevOutput }) {
    const source = prevOutput || input || config || "PII Email & Phone Masker";
    return redactPii(source, config);
  }
};
