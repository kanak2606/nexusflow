import React, { useEffect, useState } from "react";
import { Download, Moon, Play, Sun } from "lucide-react";
import { TEMPLATES } from "./data/catalog.js";
import LandingView from "./components/LandingView.jsx";
import StudioView from "./components/StudioView.jsx";
import ConnectorsView from "./components/ConnectorsView.jsx";
import SettingsView from "./components/SettingsView.jsx";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("nexusflow-theme") || "dark");
  const [view, setView] = useState("overview");
  const [flow, setFlow] = useState(() => ({
    nodes: TEMPLATES.youtube.nodes,
    edges: TEMPLATES.youtube.edges
  }));
  const [runStatus, setRunStatus] = useState("Idle");
  const [runLogs, setRunLogs] = useState(
    'Ready. Select "Run agent" to execute this workflow with the background Gemini CLI runner.'
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nexusflow-theme", theme);
  }, [theme]);

  function loadTemplate(key) {
    const tpl = TEMPLATES[key];
    if (!tpl) return;
    setFlow({
      nodes: tpl.nodes.map((n) => ({ ...n })),
      edges: tpl.edges.map((e) => ({ ...e }))
    });
    setView("studio");
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(flow, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nexusflow-workflow.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function runWorkflow() {
    setRunStatus("Running");
    setRunLogs("Dispatching workflow to background Gemini CLI agent...");
    try {
      const res = await fetch("/api/agent/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow: flow })
      });
      const data = await res.json();
      setRunStatus(data.status || "Done");
      setRunLogs(data.logs?.join("\n") || JSON.stringify(data, null, 2));
    } catch (err) {
      setRunStatus("Error");
      setRunLogs(`Execution failed: ${err.message}`);
    }
  }

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <div className="nav-left">
            <button className="brand" onClick={() => setView("overview")} type="button">
              NexusFlow
            </button>
            <nav className="nav-links">
              {[
                { id: "overview", label: "Overview" },
                { id: "studio", label: "Studio" },
                { id: "connectors", label: "Connectors" },
                { id: "settings", label: "Settings" }
              ].map((item) => (
                <button
                  key={item.id}
                  className={`nav-link ${view === item.id ? "active" : ""}`}
                  onClick={() => setView(item.id)}
                  type="button"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="nav-right">
            {view === "studio" && (
              <div className="studio-controls">
                <select
                  aria-label="Load template"
                  defaultValue=""
                  onChange={(e) => e.target.value && loadTemplate(e.target.value)}
                >
                  <option value="">Load blueprint...</option>
                  <option value="youtube">YouTube faceless studio</option>
                  <option value="linkedin">LinkedIn and Sheets tracker</option>
                  <option value="browser">Browser and Instagram sync</option>
                </select>
                <button className="btn btn-ghost btn-sm" onClick={exportJson} type="button">
                  <Download size={14} /> Export
                </button>
                <button className="btn btn-primary btn-sm" onClick={runWorkflow} type="button">
                  <Play size={14} /> Run agent
                </button>
              </div>
            )}
            <button
              className="theme-toggle"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              title="Toggle light/dark theme"
              aria-label="Toggle theme"
              type="button"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </header>

      {view === "overview" && (
        <LandingView
          onOpenStudio={() => setView("studio")}
          onLoadTemplate={loadTemplate}
          onOpenConnectors={() => setView("connectors")}
        />
      )}
      {view === "studio" && (
        <StudioView
          flow={flow}
          setFlow={setFlow}
          runStatus={runStatus}
          runLogs={runLogs}
        />
      )}
      {view === "connectors" && (
        <ConnectorsView onUseInStudio={() => setView("studio")} />
      )}
      {view === "settings" && (
        <SettingsView
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        />
      )}
    </>
  );
}
