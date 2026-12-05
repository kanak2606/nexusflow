import { EXTRA_CONNECTORS, EXTRA_INTEGRATIONS, EXTRA_TEMPLATES } from "./extensions/index.js";

const BASE_CONNECTORS = [
  { id: "cron-trigger", title: "Schedule Trigger", category: "trigger", desc: "Run on cron interval or laptop logon", config: "cron: 0 9 * * *" },
  { id: "gemini-cli", title: "Gemini CLI Worker", category: "ai", desc: "Background Gemini CLI reasoning and code agent", config: "Analyze input and produce structured output." },
  { id: "github-skill", title: "GitHub Skill Node", category: "ai", desc: "Execute a synced SKILL.md workflow", config: "skill: readme-auto-update" },
  { id: "browser-use", title: "Browser Use (Chrome)", category: "control", desc: "Control local Chrome via CDP port 9222", config: "cdp: http://127.0.0.1:9222" },
  { id: "computer-use", title: "Computer Use", category: "control", desc: "Desktop mouse, keyboard, and app control", config: "require_confirmation: true" },
  { id: "google-workspace", title: "Google Workspace", category: "suite", desc: "Gmail, Docs, Sheets, Drive, and Calendar", config: "service: sheets, action: append_row" },
  { id: "youtube-studio", title: "YouTube Studio", category: "media", desc: "Faceless script, SEO metadata, and upload slot", config: "format: 60s vertical short" },
  { id: "instagram-publish", title: "Instagram Publisher", category: "media", desc: "Stage reels, carousels, captions, and tags", config: "mode: carousel_draft" },
  { id: "linkedin-post", title: "LinkedIn Publisher", category: "media", desc: "Format and schedule thought-leadership posts", config: "tone: concise, 3 takeaways" },
  { id: "github-push", title: "GitHub Commit & Push", category: "dev", desc: "Stage changes, commit, and push to remote", config: "branch: main" },
  { id: "webhook", title: "HTTP Webhook", category: "dev", desc: "Send JSON payload to an external endpoint", config: "POST https://example.com/hook" }
];

const BASE_INTEGRATIONS = [
  { id: "gsuite", name: "Google Workspace", group: "Productivity", status: "Ready", summary: "Read Gmail threads, draft replies, update Sheets rows, and generate Docs or Calendar events." },
  { id: "youtube", name: "YouTube Studio", group: "Media", status: "Ready", summary: "Trend discovery, faceless script generation, SEO tags, thumbnail frames, and scheduled uploads." },
  { id: "instagram", name: "Instagram", group: "Media", status: "Browser-assisted", summary: "Caption writing, hashtag curation, and Reel or carousel staging via Graph API or Chrome." },
  { id: "linkedin", name: "LinkedIn", group: "Social", status: "Ready", summary: "Research industry updates, draft posts with Gemini CLI, and queue scheduled publishing." },
  { id: "github", name: "GitHub", group: "Developer", status: "Connected", summary: "Sync SKILL.md workflows, manage issues and projects, and refresh profile or repo READMEs." },
  { id: "browser", name: "Browser Use", group: "Local Control", status: "CDP 9222", summary: "Drive your laptop's live Chrome session to navigate, click, fill forms, and inspect pages." },
  { id: "computer", name: "Computer Use", group: "Local Control", status: "Guarded", summary: "Execute desktop actions, switch windows, capture screenshots, and run local scripts." },
  { id: "gemini", name: "Gemini CLI", group: "Runtime", status: "Background", summary: "Non-blocking local CLI worker for deep synthesis, code edits, and multi-step orchestration." }
];

import { GITHUB_TEMPLATE } from "./github-template.js";

const BASE_TEMPLATES = {
  github: GITHUB_TEMPLATE,
  youtube: {
    name: "YouTube Faceless Studio",
    nodes: [
      { id: "n1", type: "cron-trigger", title: "Trend Radar", category: "trigger", x: 56, y: 120, config: "Scan rising tech & finance topics" },
      { id: "n2", type: "gemini-cli", title: "Script & Scene Agent", category: "ai", x: 336, y: 120, config: "Write a 55s narration script with visual cues" },
      { id: "n3", type: "youtube-studio", title: "YouTube Uploader", category: "media", x: 616, y: 120, config: "Generate title, tags, and upload slot" }
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" }
    ]
  },
  linkedin: {
    name: "LinkedIn & Sheets Tracker",
    nodes: [
      { id: "n1", type: "google-workspace", title: "Read Topic Sheet", category: "suite", x: 56, y: 120, config: "service: sheets, range: Topics!A2:C10" },
      { id: "n2", type: "gemini-cli", title: "Post Drafter", category: "ai", x: 336, y: 120, config: "Draft a concise LinkedIn post with 3 takeaways" },
      { id: "n3", type: "linkedin-post", title: "LinkedIn Publisher", category: "media", x: 616, y: 120, config: "mode: stage_for_review" }
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" }
    ]
  },
  browser: {
    name: "Browser & Instagram Sync",
    nodes: [
      { id: "n1", type: "browser-use", title: "Chrome Research", category: "control", x: 56, y: 120, config: "cdp: http://127.0.0.1:9222" },
      { id: "n2", type: "gemini-cli", title: "Caption & Hook Writer", category: "ai", x: 336, y: 120, config: "Summarize findings into 5 carousel slides" },
      { id: "n3", type: "instagram-publish", title: "Instagram Stager", category: "media", x: 616, y: 120, config: "mode: carousel_draft" }
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" }
    ]
  }
};

export const CONNECTORS = [...BASE_CONNECTORS, ...EXTRA_CONNECTORS];
export const INTEGRATIONS = [...BASE_INTEGRATIONS, ...EXTRA_INTEGRATIONS];
export const TEMPLATES = { ...BASE_TEMPLATES, ...EXTRA_TEMPLATES };
