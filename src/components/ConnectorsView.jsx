import React, { useState } from "react";
import { INTEGRATIONS } from "../data/catalog.js";
import { filterIntegrations } from "../utils/connector-filter.js";

export default function ConnectorsView({ onUseInStudio }) {
  const [filter, setFilter] = useState("");
  const [group, setGroup] = useState("All");
  const [previews, setPreviews] = useState({});
  const [loadingId, setLoadingId] = useState(null);

  const groups = ["All", ...new Set(INTEGRATIONS.map((i) => i.group))];
  const visible = filterIntegrations(INTEGRATIONS, filter, group);

  async function handlePreview(item) {
    setLoadingId(item.id);
    try {
      const res = await fetch("/api/connectors/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ connectorId: item.id })
      });
      const data = await res.json();
      setPreviews((prev) => ({
        ...prev,
        [item.id]: typeof data.payload === "string" ? data.payload : JSON.stringify(data.payload, null, 2)
      }));
    } catch (err) {
      setPreviews((prev) => ({ ...prev, [item.id]: `Preview error: ${err.message}` }));
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <main className="page-shell">
      <h1 className="page-title">Connectors and local control</h1>
      <p className="page-sub">
        Connect Google Workspace, social publishing channels, GitHub skills, and local browser or desktop automation.
      </p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 20 }}>
        <input
          type="search"
          className="input"
          style={{ width: "100%", maxWidth: 360 }}
          placeholder="Search integrations..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            className={`btn btn-sm ${group === g ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="integration-grid">
        {visible.map((item) => (
          <div key={item.id} className="integration-item">
            <div className="integration-top">
              <strong>{item.name}</strong>
              <span className="signal-matched">{item.status}</span>
            </div>
            <p>{item.summary}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onUseInStudio(item.id)}
                type="button"
              >
                Use in studio
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => handlePreview(item)}
                type="button"
              >
                {loadingId === item.id ? "Testing..." : "Test payload"}
              </button>
            </div>
            {previews[item.id] && (
              <pre className="run-logs" style={{ marginTop: 8 }}>{previews[item.id]}</pre>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
