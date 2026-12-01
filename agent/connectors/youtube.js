export function buildYouTubeMetadata({ title, summary, tags = [] }) {
  return {
    title: String(title || "").slice(0, 100),
    description: String(summary || "").slice(0, 5000),
    tags: tags.slice(0, 15)
  };
}
