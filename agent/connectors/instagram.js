export function buildInstagramPost({ caption = "", hashtags = [], mediaType = "carousel" }) {
  const tags = hashtags.slice(0, 15).map((h) => (h.startsWith("#") ? h : `#${h}`)).join(" ");
  return { mediaType, caption: [caption.trim(), tags].filter(Boolean).join("\n\n") };
}
