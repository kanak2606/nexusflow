export function formatLinkedInPost({ topic, takeaways = [], cta = "" }) {
  const bullets = takeaways.map((t) => `- ${t}`).join("\n");
  return [topic, "", bullets, "", cta].filter(Boolean).join("\n");
}
