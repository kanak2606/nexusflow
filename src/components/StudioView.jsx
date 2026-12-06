import React, { useEffect, useRef, useState } from "react";
import { Copy, Minus, Plus, Redo2, Trash2, Undo2 } from "lucide-react";
import { createHistoryState, pushHistory, undoHistory, redoHistory } from "../utils/history-stack.js";
import { CONNECTORS } from "../data/catalog.js";
import { validateFlowClient } from "../utils/workflow.js";
import { autoLayoutWorkflow } from "../utils/auto-layout.js";
import { snapToGrid } from "../utils/grid.js";
import { resolveStudioShortcut } from "../utils/shortcuts.js";
import { filterCanvasNodes } from "../utils/node-search.js";
import { CRON_PRESETS } from "../utils/cron-presets.js";

const CATEGORIES = ["trigger", "ai", "control", "suite", "media", "dev", "action"];

export default function StudioView({
  flow,
  setFlow,
  runInput,
  setRunInput,
  runStatus,
  runLogs,
  jobHistory = [],
  onClearHistory,
  initialSelectedId = null,
  stepStatuses = {}
}) {
  const [sidebarTab, setSidebarTab] = useState("connectors");
  const [consoleTab, setConsoleTab] = useState("output");
  const [connectorFilter, setConnectorFilter] = useState("");
  const [skillQuery, setSkillQuery] = useState("");
  const [skillResults, setSkillResults] = useState([]);
  const [skillSearching, setSkillSearching] = useState(false);
  const [inspectedSkill, setInspectedSkill] = useState(null);
  const [selectedId, setSelectedId] = useState(initialSelectedId);
  const [pendingFromId, setPendingFromId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [savedName, setSavedName] = useState("");

  async function saveWorkflowToLibrary() {
    const name = savedName.trim() || `Workflow ${flow.nodes.length}n`;
    await fetch("/api/workflows", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, workflow: flow })
    });
    setSavedName("");
  }
  const [history, setHistory] = useState(() => createHistoryState(flow));

  function commitFlowChange(nextOrUpdater) {
    setFlow((prev) => {
      const next = typeof nextOrUpdater === "function" ? nextOrUpdater(prev) : nextOrUpdater;
      setHistory((h) => pushHistory(h, prev));
      return next;
    });
  }

  function handleUndo() {
    setHistory((h) => {
      if (h.past.length === 0) return h;
      const prev = h.past[h.past.length - 1];
      setFlow(prev);
      return undoHistory(h);
    });
  }

  function handleRedo() {
    setHistory((h) => {
      if (h.future.length === 0) return h;
      const next = h.future[0];
      setFlow(next);
      return redoHistory(h);
    });
  }
  const stageRef = useRef(null);

  useEffect(() => {
    if (initialSelectedId) {
      setSelectedId(initialSelectedId);
    }
  }, [initialSelectedId]);

  useEffect(() => {
    function onKeyDown(e) {
      const action = resolveStudioShortcut(e);
      if (!action) return;
      e.preventDefault();
      if (action === "delete") deleteSelected();
      if (action === "undo") handleUndo();
      if (action === "redo") handleRedo();
      if (action === "duplicate") duplicateSelected();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const selectedNode = flow.nodes.find((n) => n.id === selectedId) || null;
  const validation = validateFlowClient(flow);

  function addNode(item, pos) {
    const id = `n${Date.now().toString(36).slice(-4)}${flow.nodes.length + 1}`;
    const node = {
      id,
      type: item.id || item.type || "custom",
      title: item.title || "New Node",
      category: item.category || "action",
      x: pos?.x ?? 80 + flow.nodes.length * 40,
      y: pos?.y ?? 100 + (flow.nodes.length % 4) * 35,
      config: item.config || ""
    };
    commitFlowChange((prev) => ({ ...prev, nodes: [...prev.nodes, node] }));
    setSelectedId(id);
  }

  function handleDrop(e) {
    e.preventDefault();
    const raw = e.dataTransfer.getData("application/json");
    if (!raw || !stageRef.current) return;
    const item = JSON.parse(raw);
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(20, Math.round((e.clientX - rect.left + stageRef.current.scrollLeft) / zoom - 110));
    const y = Math.max(20, Math.round((e.clientY - rect.top + stageRef.current.scrollTop) / zoom - 36));
    addNode(item, { x, y });
  }

  function startNodeDrag(e, node) {
    if (e.target.classList.contains("port")) return;
    setSelectedId(node.id);
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = node.x;
    const origY = node.y;

    function onMove(moveEvent) {
      const rawX = origX + (moveEvent.clientX - startX) / zoom;
      const rawY = origY + (moveEvent.clientY - startY) / zoom;
      const nextX = snapEnabled ? snapToGrid(rawX) : Math.max(10, Math.round(rawX));
      const nextY = snapEnabled ? snapToGrid(rawY) : Math.max(10, Math.round(rawY));
      setFlow((prev) => ({
        ...prev,
        nodes: prev.nodes.map((n) => (n.id === node.id ? { ...n, x: nextX, y: nextY } : n))
      }));
    }

    function onUp() {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  function connectTo(targetId) {
    if (!pendingFromId || pendingFromId === targetId) {
      setPendingFromId(null);
      return;
    }
    setFlow((prev) => {
      const exists = prev.edges.some((edge) => edge.from === pendingFromId && edge.to === targetId);
      if (exists) return prev;
      return { ...prev, edges: [...prev.edges, { from: pendingFromId, to: targetId }] };
    });
    setPendingFromId(null);
  }

  function removeEdge(from, to) {
    setFlow((prev) => ({
      ...prev,
      edges: prev.edges.filter((edge) => !(edge.from === from && edge.to === to))
    }));
  }

  function updateSelected(patch) {
    if (!selectedId) return;
    setFlow((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === selectedId ? { ...n, ...patch } : n))
    }));
  }

  function duplicateSelected() {
    if (!selectedNode) return;
    addNode(
      {
        id: selectedNode.type,
        title: `${selectedNode.title} copy`,
        category: selectedNode.category,
        config: selectedNode.config
      },
      { x: selectedNode.x + 36, y: selectedNode.y + 42 }
    );
  }

  function deleteSelected() {
    if (!selectedId) return;
    commitFlowChange((prev) => ({
      nodes: prev.nodes.filter((n) => n.id !== selectedId),
      edges: prev.edges.filter((e) => e.from !== selectedId && e.to !== selectedId)
    }));
    setSelectedId(null);
  }

  async function handleSkillSearch(e) {
    e.preventDefault();
    if (!skillQuery.trim()) return;
    setSkillSearching(true);
    try {
      const res = await fetch(`/api/skills/search?q=${encodeURIComponent(skillQuery.trim())}`);
      const data = await res.json();
      setSkillResults(data.skills || []);
    } catch {
      setSkillResults([]);
    } finally {
      setSkillSearching(false);
    }
  }

  const filteredConnectors = CONNECTORS.filter((c) => {
    const q = connectorFilter.trim().toLowerCase();
    return !q || `${c.title} ${c.desc}`.toLowerCase().includes(q);
  });

  return (
    <main className="studio-layout">
      <aside className="sidebar">
        <div className="ruled-tabs">
          <button
            className={`tab-btn ${sidebarTab === "connectors" ? "active" : ""}`}
            onClick={() => setSidebarTab("connectors")}
            type="button"
          >
            Connectors
          </button>
          <button
            className={`tab-btn ${sidebarTab === "skills" ? "active" : ""}`}
            onClick={() => setSidebarTab("skills")}
            type="button"
          >
            GitHub skills
          </button>
        </div>

        {sidebarTab === "connectors" ? (
          <div>
            <input
              type="search"
              className="input"
              style={{ width: "100%" }}
              placeholder="Filter connectors..."
              value={connectorFilter}
              onChange={(e) => setConnectorFilter(e.target.value)}
            />
            <div className="palette-list">
              {filteredConnectors.map((item) => (
                <div
                  key={item.id}
                  className="palette-item"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("application/json", JSON.stringify(item))}
                  onClick={() => addNode(item)}
                >
                  <strong>{item.title}</strong>
                  <small>{item.desc}</small>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <form className="skill-search-form" onSubmit={handleSkillSearch}>
              <input
                type="search"
                className="input"
                placeholder="youtube, linkedin, github..."
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
              />
              <button className="btn btn-primary btn-sm" type="submit">
                {skillSearching ? "..." : "Sync"}
              </button>
            </form>
            <div className="palette-list">
              {skillResults.length === 0 ? (
                <p className="muted-note">
                  Describe what you want to automate to match relevant GitHub skills.
                </p>
              ) : (
                skillResults.map((skill) => (
                  <div
                    key={skill.name}
                    className="palette-item"
                    onClick={() =>
                      addNode({
                        id: "github-skill",
                        title: skill.name,
                        category: "ai",
                        config: `skill: ${skill.name}\nsource: ${skill.source}`
                      })
                    }
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                      <strong>{skill.name}</strong>
                      <button
                        className="btn btn-ghost btn-sm"
                        type="button"
                        onClick={async (e) => {
                          e.stopPropagation();
                          const res = await fetch(`/api/skills/inspect?name=${encodeURIComponent(skill.name)}`);
                          if (res.ok) setInspectedSkill(await res.json());
                        }}
                      >
                        Inspect
                      </button>
                    </div>
                    <small>{skill.source}, {skill.description}</small>
                  </div>
                ))
              )}
            </div>
            {inspectedSkill && (
              <div className="run-logs" style={{ marginTop: 8 }}>
                <strong>{inspectedSkill.name}</strong>
                <div>{inspectedSkill.description}</div>
              </div>
            )}
          </div>
        )}
      </aside>

      <section className="canvas-wrapper">
        <div className="canvas-toolbar">
          <div className="toolbar-actions">
            <span className="num">{flow.nodes.length} nodes / {flow.edges.length} connections</span>
            <select
              aria-label="Jump to node"
              className="input"
              style={{ minHeight: 30, padding: "2px 8px" }}
              value={selectedId || ""}
              onChange={(e) => setSelectedId(e.target.value || null)}
            >
              <option value="">Jump to node...</option>
              {filterCanvasNodes(flow.nodes, "").map((n) => (
                <option key={n.id} value={n.id}>{n.title}</option>
              ))}
            </select>
            <span className={validation.valid ? "signal-matched" : "signal-open"} title={validation.errors.join("; ")}>
              {validation.valid ? "Valid graph" : validation.errors[0]}
            </span>
          </div>
          <div className="toolbar-actions">
            <button className="btn btn-ghost btn-sm" aria-label="Undo" disabled={history.past.length === 0} onClick={handleUndo} type="button">
              <Undo2 size={13} />
            </button>
            <button className="btn btn-ghost btn-sm" aria-label="Redo" disabled={history.future.length === 0} onClick={handleRedo} type="button">
              <Redo2 size={13} />
            </button>
            <button
              className="btn btn-ghost btn-sm"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
              type="button"
            >
              <Minus size={13} />
            </button>
            <span className="num">{Math.round(zoom * 100)}%</span>
            <button
              className="btn btn-ghost btn-sm"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
              type="button"
            >
              <Plus size={13} />
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => commitFlowChange((prev) => autoLayoutWorkflow(prev))}
              type="button"
            >
              Auto-layout
            </button>
            <button
              className={`btn btn-sm ${snapEnabled ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setSnapEnabled((s) => !s)}
              type="button"
            >
              Snap: {snapEnabled ? "On" : "Off"}
            </button>
            <input
              type="text"
              className="input"
              style={{ width: 120, minHeight: 30, padding: "4px 8px" }}
              placeholder="Save name..."
              value={savedName}
              onChange={(e) => setSavedName(e.target.value)}
            />
            <button className="btn btn-ghost btn-sm" onClick={saveWorkflowToLibrary} type="button">
              Save
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setFlow({ nodes: [], edges: [] });
                setSelectedId(null);
              }}
              type="button"
            >
              Clear
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="canvas-stage"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <svg className="wire-layer">
            {flow.edges.map((edge) => {
              const from = flow.nodes.find((n) => n.id === edge.from);
              const to = flow.nodes.find((n) => n.id === edge.to);
              if (!from || !to) return null;
              const x1 = (from.x + 224) * zoom;
              const y1 = (from.y + 44) * zoom;
              const x2 = to.x * zoom;
              const y2 = (to.y + 44) * zoom;
              const dx = Math.max(50, Math.abs(x2 - x1) * 0.5);
              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={`M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                  style={{ pointerEvents: "stroke", cursor: "pointer" }}
                  onClick={() => removeEdge(edge.from, edge.to)}
                >
                  <title>Click wire to disconnect</title>
                </path>
              );
            })}
          </svg>

          <div className="node-layer" style={{ transform: `scale(${zoom})` }}>
            {flow.nodes.map((node) => (
              <div
                key={node.id}
                className={`flow-node ${node.id === selectedId ? "selected" : ""}`}
                style={{ left: node.x, top: node.y }}
                onMouseDown={(e) => startNodeDrag(e, node)}
              >
                <div
                  className="port port-in"
                  title="Click to connect"
                  onClick={(e) => {
                    e.stopPropagation();
                    connectTo(node.id);
                  }}
                />
                <div className="node-cat" style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{node.category}</span>
                  {stepStatuses[node.id] && <span>{stepStatuses[node.id]}</span>}
                </div>
                <div className="node-title">{node.title}</div>
                <div className="node-desc">{node.config || node.type}</div>
                <div
                  className={`port port-out ${pendingFromId === node.id ? "pending" : ""}`}
                  title="Click then click target input port"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPendingFromId(node.id);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="sidebar right-sidebar">
        <div className="inspector-section">
          <h3>Node inspector</h3>
          {!selectedNode ? (
            <div className="muted-note">
              Select a node on the canvas to configure its prompt, category, or connector settings.
            </div>
          ) : (
            <div>
              <label className="field">
                <span>Title</span>
                <input
                  type="text"
                  className="input"
                  value={selectedNode.title}
                  onChange={(e) => updateSelected({ title: e.target.value })}
                />
              </label>
              <label className="field">
                <span>Category</span>
                <select
                  className="input"
                  value={selectedNode.category}
                  onChange={(e) => updateSelected({ category: e.target.value })}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Retries on failure</span>
                <select
                  className="input"
                  value={String(selectedNode.retries ?? 0)}
                  onChange={(e) => updateSelected({ retries: Number(e.target.value) })}
                >
                  <option value="0">0 (no retry)</option>
                  <option value="1">1 retry</option>
                  <option value="2">2 retries</option>
                </select>
              </label>
              {selectedNode.type === "cron-trigger" && (
                <div style={{ marginBottom: 8 }}>
                  <div className="muted-note" style={{ marginBottom: 4 }}>Cron preview: {selectedNode.config || "none"}</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {CRON_PRESETS.map((p) => (
                      <button key={p.label} type="button" className="btn btn-ghost btn-sm" onClick={() => updateSelected({ config: p.value })}>
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <label className="field">
                <span>Prompt / configuration (supports {"{{input}}"} & {"{{prev.output}}"})</span>
                <textarea
                  className="input textarea"
                  rows={4}
                  value={selectedNode.config}
                  onChange={(e) => updateSelected({ config: e.target.value })}
                />
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-ghost btn-sm" onClick={duplicateSelected} type="button">
                  <Copy size={13} /> Duplicate
                </button>
                <button className="btn btn-danger btn-sm" onClick={deleteSelected} type="button">
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="console-section">
          <label className="field">
            <span>Workflow input ({"{{input}}"})</span>
            <input
              type="text"
              className="input"
              placeholder="Optional topic or seed input..."
              value={runInput}
              onChange={(e) => setRunInput(e.target.value)}
            />
          </label>
          <div className="console-header">
            <div className="ruled-tabs" style={{ marginBottom: 0, borderBottom: 0 }}>
              <button
                className={`tab-btn ${consoleTab === "output" ? "active" : ""}`}
                onClick={() => setConsoleTab("output")}
                type="button"
              >
                Console
              </button>
              <button
                className={`tab-btn ${consoleTab === "history" ? "active" : ""}`}
                onClick={() => setConsoleTab("history")}
                type="button"
              >
                History ({jobHistory.length})
              </button>
            </div>
            <span className="signal-open">{runStatus}</span>
          </div>
          {consoleTab === "output" ? (
            <pre className="run-logs">{runLogs}</pre>
          ) : (
            <div className="run-logs">
              {jobHistory.length === 0 ? (
                <span className="muted-note">No saved runs yet. Click Dry run or Run agent.</span>
              ) : (
                <>
                  {jobHistory.map((job) => (
                    <div key={job.id} style={{ paddingBottom: 8, marginBottom: 8, borderBottom: "1px solid var(--color-rule)" }}>
                      <strong>#{job.id}</strong> · {job.dryRun ? "dry-run" : "live"} · {job.status} ({job.nodeCount || "?"} nodes)
                    </div>
                  ))}
                  {onClearHistory && (
                    <button className="btn btn-ghost btn-sm" onClick={onClearHistory} type="button">
                      Clear history
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </aside>
    </main>
  );
}
