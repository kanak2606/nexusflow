export const CONNECTORS = [
  { id: "cron-trigger", title: "Schedule Trigger", category: "trigger", desc: "Run workflow on a daily or cron schedule", config: "cron: 0 9 * * *" },
  { id: "gemini-cli", title: "Gemini CLI Agent", category: "ai", desc: "Background Gemini CLI reasoning & code worker", config: "Analyze input and produce structured output." },
  { id: "github-skill", title: "GitHub Skill Node", category: "ai", desc: "Execute a synced SKILL.md workflow", config: "skill: readme-auto-update" },
  { id: "linkedin-post", title: "LinkedIn Publisher", category: "action", desc: "Format and stage a LinkedIn post", config: "tone: concise, include 3 takeaways" },
  { id: "youtube-studio", title: "YouTube Faceless Studio", category: "action", desc: "Script, scene cues, and SEO metadata", config: "format: 60s vertical short" },
  { id: "github-push", title: "GitHub Commit & Push", category: "action", desc: "Commit changes and push to target repo", config: "branch: main" },
  { id: "webhook", title: "HTTP Webhook", category: "action", desc: "Send JSON payload to an external endpoint", config: "POST https://example.com/hook" }
];

export const TEMPLATES = {
  linkedin: {
    nodes: [
      { id: "n1", type: "cron-trigger", title: "Morning Industry Radar", category: "trigger", x: 60, y: 120, config: "Fetch top 3 AI engineering updates" },
      { id: "n2", type: "gemini-cli", title: "Gemini CLI Post Drafter", category: "ai", x: 350, y: 120, config: "Draft a crisp LinkedIn post with a hook and 3 bullet takeaways" },
      { id: "n3", type: "linkedin-post", title: "LinkedIn Publisher", category: "action", x: 640, y: 120, config: "mode: stage_for_review" }
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" }
    ]
  },
  youtube: {
    nodes: [
      { id: "n1", type: "cron-trigger", title: "Trend Discovery", category: "trigger", x: 60, y: 120, config: "Scan rising tech & finance topics" },
      { id: "n2", type: "gemini-cli", title: "Script & Scene Planner", category: "ai", x: 350, y: 120, config: "Write a 55-second narration script with visual cues" },
      { id: "n3", type: "youtube-studio", title: "YouTube Uploader", category: "action", x: 640, y: 120, config: "Generate title, tags, and upload slot" }
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" }
    ]
  },
  github: {
    nodes: [
      { id: "n1", type: "cron-trigger", title: "Daily Repo Check", category: "trigger", x: 60, y: 120, config: "cron: 0 21 * * *" },
      { id: "n2", type: "github-skill", title: "README Auto-Update", category: "ai", x: 350, y: 120, config: "skill: readme-auto-update" },
      { id: "n3", type: "github-push", title: "Git Commit & Push", category: "action", x: 640, y: 120, config: "branch: main" }
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" }
    ]
  }
};
