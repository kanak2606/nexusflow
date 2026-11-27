import React, { useState } from "react";
import { INTEGRATIONS } from "../data/catalog.js";

export default function ConnectorsView({ onUseInStudio }) {
  const [filter, setFilter] = useState("");
  const visible = INTEGRATIONS.filter((item) => {
    const q = filter.trim().toLowerCase();
    return !q || `${item.name} ${item.group} ${item.summary}`.toLowerCase().includes(q);
  });

  return (
    <main className="page-shell">
      <h1 className="page-title">Connectors and local control</h1>
      <p className="page-sub">
        Connect Google Workspace, social publishing channels, GitHub skills, and local browser or desktop automation.
      </p>

      <div style={{ marginBottom: 20 }}>
        <input
          type="search"
          className="input"
          style={{ width: "100%", maxWidth: 360 }}
          placeholder="Search integrations..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <div className="integration-grid">
        {visible.map((item) => (
          <div key={item.id} className="integration-item">
            <div className="integration-top">
              <strong>{item.name}</strong>
              <span className="signal-matched">{item.status}</span>
            </div>
            <p>{item.summary}</p>
            <div>
              <button className="btn btn-ghost btn-sm" onClick={onUseInStudio} type="button">
                Use in studio
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
