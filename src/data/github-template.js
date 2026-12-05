export const GITHUB_TEMPLATE = {
  name: "GitHub Skill Sync",
  nodes: [
    { id: "g1", type: "github-skill", title: "Skill Matcher", category: "ai", x: 56, y: 120, config: "skill: readme-auto-update" },
    { id: "g2", type: "gemini-cli", title: "Repo Analyzer", category: "ai", x: 336, y: 120, config: "Summarize changes for {{input}}" },
    { id: "g3", type: "github-push", title: "Commit & Push", category: "dev", x: 616, y: 120, config: "branch: main" }
  ],
  edges: [
    { from: "g1", to: "g2" },
    { from: "g2", to: "g3" }
  ]
};
