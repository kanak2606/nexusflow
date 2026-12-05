import React, { useEffect, useRef, useState } from "react";
import { Download, FlaskConical, Moon, Play, Sun, Upload } from "lucide-react";
import { CONNECTORS, TEMPLATES } from "./data/catalog.js";
import { INTEGRATION_TO_CONNECTOR } from "./utils/workflow.js";
import { mapJobStepsToStatus } from "./utils/step-status.js";
import LandingView from "./components/LandingView.jsx";
import StudioView from "./components/StudioView.jsx";
import ConnectorsView from "./components/ConnectorsView.jsx";
import SettingsView from "./components/SettingsView.jsx";

function loadSavedFlow() {
  try {
    const raw = localStorage.getItem("nexusflow-flow");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed?.nodes) && Array.isArray(parsed?.edges)) return parsed;
    }
  } catch {
    // ignore corrupted local storage
  }
  return {
    nodes: TEMPLATES.youtube.nodes,
    edges: TEMPLATES.youtube.edges
  };
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("nexusflow-theme") || "dark");
  const [view, setView] = useState("overview");
  const [flow, setFlow] = useState(loadSavedFlow);
  const [runInput, setRunInput] = useState("");
  const [runStatus, setRunStatus] = useState("Idle");
  const [runLogs, setRunLogs] = useState(
    'Ready. Select "Dry run" to simulate or "Run agent" to execute via Gemini CLI.'
  );
  const [jobHistory, setJobHistory] = useState([]);
  const [pendingSelectId, setPendingSelectId] = useState(null);
  const [stepStatuses, setStepStatuses] = useState({});
  const importInputRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nexusflow-theme", theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem("nexusflow-flow", JSON.stringify(flow));
    } catch {
      // ignore quota errors
    }
  }, [flow]);

  useEffect(() => {
    refreshJobs();
  }, []);

  async function refreshJobs() {
    try {
      const res = await fetch("/api/agent/jobs");
      if (!res.ok) return;
      const data = await res.json();
      setJobHistory(data.jobs || []);
    } catch {
      // server optional during static preview
    }
  }

  async function clearHistory() {
    try {
      await fetch("/api/agent/jobs", { method: "DELETE" });
      setJobHistory([]);
    } catch {
      setJobHistory([]);
    }
  }

  function loadTemplate(key) {
    const tpl = TEMPLATES[key];
    if (!tpl) return;
    setFlow({
      nodes: tpl.nodes.map((n) => ({ ...n })),
      edges: tpl.edges.map((e) => ({ ...e }))
    });
    setPendingSelectId(null);
    setView("studio");
  }

  function addConnectorToStudio(integrationId) {
    const connectorId = INTEGRATION_TO_CONNECTOR[integrationId] || integrationId;
    const item = CONNECTORS.find((c) => c.id === connectorId) || CONNECTORS[0];
    const id = `n${Date.now().toString(36).slice(-4)}${flow.nodes.length + 1}`;
    const node = {
      id,
      type: item.id,
      title: item.title,
      category: item.category,
      x: 80 + (flow.nodes.length % 4) * 56,
      y: 100 + (flow.nodes.length % 3) * 70,
      config: item.config
    };
    setFlow((prev) => ({ ...prev, nodes: [...prev.nodes, node] }));
    setPendingSelectId(id);
    setView("studio");
  }

  async function exportMarkdown() {
    const res = await fetch("/api/workflows/markdown", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflow: flow })
    });
    const data = await res.json();
    const blob = new Blob([data.markdown || ""], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nexusflow-workflow.md";
    a.click();
    URL.revokeObjectURL(url);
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

  async function handleImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed?.nodes) || !Array.isArray(parsed?.edges)) {
        throw new Error("JSON must contain nodes[] and edges[] arrays.");
      }
      setFlow({ nodes: parsed.nodes, edges: parsed.edges });
      setRunStatus("Imported");
      setRunLogs(`Imported workflow (${parsed.nodes.length} nodes, ${parsed.edges.length} edges).`);
    } catch (err) {
      setRunStatus("Error");
      setRunLogs(`Import failed: ${err.message}`);
    } finally {
      e.target.value = "";
    }
  }

  async function executeWorkflow({ dryRun = false } = {}) {
    setRunStatus(dryRun ? "Simulating" : "Running");
    setRunLogs(
      dryRun
        ? "Running dry-run simulation across workflow nodes..."
        : "Dispatching workflow to background Gemini CLI agent..."
    );
    try {
      const res = await fetch("/api/agent/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow: flow, dryRun, input: runInput })
      });
      const data = await res.json();
      if (!res.ok) {
        setRunStatus("Invalid");
        setRunLogs(data.error || "Workflow validation failed.");
        return;
      }
      setStepStatuses(mapJobStepsToStatus(data.steps));
      setRunStatus(dryRun ? "Dry-run OK" : data.status || "Done");
      setRunLogs(data.logs?.join("\n") || JSON.stringify(data, null, 2));
      refreshJobs();
    } catch (err) {
      setRunStatus("Error");
      setRunLogs(`Execution failed: ${err.message}`);
    }
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ theme: next })
    }).catch(() => {});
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
                  {Object.entries(TEMPLATES).map(([key, tpl]) => (
                    <option key={key} value={key}>{tpl.name}</option>
                  ))}
                </select>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  style={{ display: "none" }}
                  onChange={handleImportFile}
                />
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => importInputRef.current?.click()}
                  type="button"
                >
                  <Upload size={14} /> Import
                </button>
                <button className="btn btn-ghost btn-sm" onClick={exportJson} type="button">
                  <Download size={14} /> Export
                </button>
                <button className="btn btn-ghost btn-sm" onClick={exportMarkdown} type="button">
                  Export MD
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => executeWorkflow({ dryRun: true })}
                  type="button"
                >
                  <FlaskConical size={14} /> Dry run
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => executeWorkflow({ dryRun: false })}
                  type="button"
                >
                  <Play size={14} /> Run agent
                </button>
              </div>
            )}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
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
          runInput={runInput}
          setRunInput={setRunInput}
          runStatus={runStatus}
          runLogs={runLogs}
          jobHistory={jobHistory}
          onClearHistory={clearHistory}
          initialSelectedId={pendingSelectId}
          stepStatuses={stepStatuses}
        />
      )}
      {view === "connectors" && (
        <ConnectorsView onUseInStudio={addConnectorToStudio} />
      )}
      {view === "settings" && (
        <SettingsView
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
    </>
  );
}
