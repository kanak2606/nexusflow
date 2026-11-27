# NexusFlow — Design System & Screen Schema

## 1. Visual Identity & Theme Tokens

NexusFlow supports **Light (White)** and **Dark (Deep Slate)** themes via CSS custom properties on `html[data-theme]`.

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#f8fafc` | `#090d16` | App canvas & page background |
| `--surface` | `#ffffff` | `#111827` | Cards, navbar, sidebars, nodes |
| `--surface-alt` | `#f1f5f9` | `#1e293b` | Inputs, pills, hover states |
| `--border` | `#e2e8f0` | `#263244` | Hairline 1px borders |
| `--text` | `#0f172a` | `#f8fafc` | Primary headings & labels |
| `--text-muted` | `#475569` | `#94a3b8` | Descriptions & secondary metadata |
| `--primary` | `#2563eb` | `#3b82f6` | Primary CTAs, active wires, focus |
| `--accent-ai` | `#6366f1` | `#818cf8` | Gemini CLI & AI Skill badges |
| `--accent-trigger` | `#10b981` | `#34d399` | Trigger & schedule badges |

---

## 2. Screen Architecture

```mermaid
flowchart LR
  Navbar["Top Navbar (Brand, Overview/Studio, Theme Toggle, Run Agent)"]
  Navbar --> Landing["Screen 1: Landing Overview"]
  Navbar --> Studio["Screen 2: Visual Agent Studio"]
  Studio --> Left["Left Palette: Connectors & GitHub Skill Sync"]
  Studio --> Center["Center Canvas: Drag-and-Drop Nodes + Bezier Wires"]
  Studio --> Right["Right Panel: Node Inspector + Gemini CLI Console"]
```

### Screen 1: Landing Overview (`/`)
- **Navbar (58px)**: Brand mark (`NF NexusFlow`), View Switcher (`Overview` | `Studio`), Light/Dark toggle.
- **Hero Split**:
  - Left: Badge, H1 headline, subheadline, primary CTA (`Open Visual Studio`), secondary CTA (`Try YouTube Faceless Flow`).
  - Right: Animated live pipeline preview card (`Trend Radar` → `Gemini CLI` → `YouTube Uploader`) with pulsing data-flow indicators.
- **Capabilities Grid (4 columns)**: Drag & Drop Canvas, Background Gemini CLI, GitHub Skill Sync, Universal Connectors.
- **Starter Blueprints (3 columns)**: LinkedIn Automation, YouTube Faceless Maker, GitHub Profile Sync (each opens directly in Studio).

### Screen 2: Visual Agent Studio (`/studio`)
- **Left Sidebar (280px)**:
  - Segmented tab control: `Connectors` | `GitHub Skills`.
  - Searchable, draggable node cards (click or drag onto canvas).
  - Live GitHub Skill Sync input (`Sync` button queries `/api/skills/search`).
- **Center Canvas (Fluid 1fr)**:
  - Dotted grid stage with zoom controls (`60%–150%`), node/edge counter, and `Clear` action.
  - Draggable `220px` rounded cards with input/output ports and animated SVG cubic Bezier wires.
- **Right Sidebar (320px)**:
  - Top: **Node Inspector** (edit title, category badge, prompt/config, delete node).
  - Bottom: **Agent Run Console** (status pill `Idle` / `Running` / `Completed` + scrollable execution log from `/api/agent/run`).

---

## 3. Motion & Animation Spec (Framer Motion)
- **Page / View Transitions**: Cross-fade + subtle `y: 8 -> 0` spring (`duration: 0.28s`).
- **Cards & Blueprints**: Staggered entrance (`staggerChildren: 0.06s`) and smooth hover lift (`y: -3`).
- **Canvas Nodes**: Spring scale-in on drop (`scale: 0.92 -> 1`) and crisp selection ring transition.
- **Pipeline Preview**: Animated pulse along connector arrows to communicate live agent flow.
