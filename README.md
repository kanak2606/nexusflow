# NexusFlow

**Visual AI Agent Orchestration Platform** — Design, connect, and run autonomous AI workflows with a drag-and-drop canvas, background Gemini CLI execution, and GitHub-synced skills.

## Features

- **Visual Drag-and-Drop Builder**: Compose multi-step agent pipelines with triggers, AI reasoning nodes, and action connectors on an interactive SVG/HTML canvas.
- **Light & Dark Themes**: Clean, high-contrast interface with instant light/dark mode switching.
- **Background Gemini CLI Agent**: Spawn and monitor non-blocking Gemini CLI tasks directly from workflow nodes or the REST API.
- **GitHub Skill Sync**: Search and match community `SKILL.md` workflows from GitHub repositories based on natural-language goals.
- **Ready-to-Use Templates**:
  - **LinkedIn Automation**: Topic research, post drafting, and scheduled publishing pipeline.
  - **YouTube Faceless Channel Maker**: Trend discovery, script generation, scene planning, and upload staging.
  - **GitHub Profile Maintainer**: Automated repo analysis and README refresh workflows.

## Quick Start

```bash
# Start the local server (Node.js 18+ required)
node server.js
```

Open `http://localhost:3456` in your browser to explore the landing page and launch the visual studio.

## Project Structure

```text
nexusflow/
├── server.js                 # Local HTTP server & workflow API
├── agent/
│   ├── gemini-runner.js      # Background Gemini CLI process manager
│   └── skill-sync.js         # GitHub skill discovery & matching
├── public/
│   ├── index.html            # Landing page + Visual Builder UI
│   ├── styles.css            # Light & dark theme design system
│   ├── app.js                # Navigation, theme toggle, API integration
│   ├── canvas.js             # Drag-and-drop node & wire engine
│   └── templates.js          # Sample LinkedIn, YouTube, and GitHub flows
└── ROADMAP.md                # 30-day feature development plan
```

## Requirements

- [Node.js](https://nodejs.org/) v18+
- [GitHub CLI (`gh`)](https://cli.github.com/) (optional, for live GitHub skill sync)
- [Gemini CLI](https://github.com/google-gemini/gemini-cli) (optional, for live background agent execution)

## CI/CD

- **Real-time portfolio sync** (`.github/workflows/notify-portfolio.yml`): automatically dispatches `repo-activity` events to `kanak2606/kanak2606` on pushes, PRs, issues, releases, branches, and tags so profile graphics and telemetry update immediately.
