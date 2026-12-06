# NexusFlow Architecture

NexusFlow pairs a React 19 + Vite visual studio (`src/`) with a Node.js orchestration runtime (`server.js` and `agent/`).

1. **Studio Canvas**: Drag-and-drop DAG editor with undo/redo, snap-to-grid, auto-layout, keyboard shortcuts, and live cycle validation.
2. **Execution Engine**: Topologically sorts nodes, interpolates `{{input}}` / `{{prev.output}}`, supports dry-run simulation and retries, and persists run history.
3. **Connectors & Control**: Unified preview/test endpoints for Workspace, YouTube, Instagram, LinkedIn, Webhooks, Chrome CDP, and guarded Computer Use.
