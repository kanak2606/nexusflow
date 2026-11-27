import React, { useRef, useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CONNECTORS } from "../data/catalog.js";

export default function StudioView({ flow, setFlow, runStatus, runLogs }) {
  const [sidebarTab, setSidebarTab] = useState("connectors");
  const [connectorFilter, setConnectorFilter] = useState("");
  const [skillQuery, setSkillQuery] = useState("");
  const [skillResults, setSkillResults] = useState([]);
  const [skillSearching, setSkillSearching] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [pendingFromId, setPendingFromId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const stageRef = useRef(null);

  const selectedNode = flow.nodes.find((n) => n.id === selectedId) || null;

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
    setFlow((prev) => ({ ...prev, nodes: [...prev.nodes, node] }));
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
      const nextX = Math.max(10, Math.round(origX + (moveEvent.clientX - startX) / zoom));
      const nextY = Math.max(10, Math.round(origY + (moveEvent.clientY - startY) / zoom));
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

  function updateSelected(patch) {
    if (!selectedId) return;
    setFlow((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === selectedId ? { ...n, ...patch } : n))
    }));
  }

  function deleteSelected() {
    if (!selectedId) return;
    setFlow((prev) => ({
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
                    <strong>{skill.name}</strong>
                    <small>{skill.source}, {skill.description}</small>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </aside>

      <section className="canvas-wrapper">
        <div className="canvas-toolbar">
          <span className="num">{flow.nodes.length} nodes / {flow.edges.length} connections</span>
          <div className="toolbar-actions">
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
              type="button"
            >
              <Minus size={13} />
            </button>
            <span className="num">{Math.round(zoom * 100)}%</span>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
              type="button"
            >
              <Plus size={13} />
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
                  strokeWidth="1.8"
                />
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
                <div className="node-cat">{node.category}</div>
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
              Select a node on the canvas to configure its prompt, model, or connector settings.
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
                <input type="text" className="input" value={selectedNode.category} readOnly />
              </label>
              <label className="field">
                <span>Prompt / configuration</span>
                <textarea
                  className="input textarea"
                  rows={5}
                  value={selectedNode.config}
                  onChange={(e) => updateSelected({ config: e.target.value })}
                />
              </label>
              <button className="btn btn-danger btn-sm" onClick={deleteSelected} type="button">
                <Trash2 size={13} /> Delete node
              </button>
            </div>
          )}
        </div>

        <div className="console-section">
          <div className="console-header">
            <h3>Agent console</h3>
            <span className="signal-open">{runStatus}</span>
          </div>
          <pre className="run-logs">{runLogs}</pre>
        </div>
      </aside>
    </main>
  );
}
