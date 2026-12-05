import React, { useEffect, useState } from "react";

export default function SettingsView({ theme, onToggleTheme }) {
  const [cdpPort, setCdpPort] = useState("9222");
  const [confirmDesktop, setConfirmDesktop] = useState(true);
  const [geminiBinary, setGeminiBinary] = useState("gemini");
  const [savedNotice, setSavedNotice] = useState("");
  const [cdpStatus, setCdpStatus] = useState("");
  const [envKeys, setEnvKeys] = useState([]);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.cdpPort) setCdpPort(String(data.cdpPort));
        if (typeof data.confirmDesktop === "boolean") setConfirmDesktop(data.confirmDesktop);
        if (data.geminiBinary) setGeminiBinary(data.geminiBinary);
      })
      .catch(() => {});
    fetch("/api/settings/env").then((r) => (r.ok ? r.json() : null)).then((d) => d?.keys && setEnvKeys(d.keys)).catch(() => {});
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, cdpPort, confirmDesktop, geminiBinary })
      });
      const updated = await res.json();
      setCdpPort(String(updated.cdpPort));
      setConfirmDesktop(Boolean(updated.confirmDesktop));
      setGeminiBinary(updated.geminiBinary);
      setSavedNotice("Settings saved to logs/settings.json.");
    } catch (err) {
      setSavedNotice(`Failed to save settings: ${err.message}`);
    }
    setTimeout(() => setSavedNotice(""), 3000);
  }

  async function testCdpConnection() {
    setCdpStatus("Checking Chrome CDP...");
    try {
      const res = await fetch(`/api/control/cdp/status?port=${encodeURIComponent(cdpPort)}`);
      const data = await res.json();
      setCdpStatus(
        data.connected
          ? `Connected to ${data.endpoint}`
          : `Offline (${data.error || `HTTP ${data.status}`})`
      );
    } catch (err) {
      setCdpStatus(`Check failed: ${err.message}`);
    }
  }

  return (
    <main className="page-shell">
      <h1 className="page-title">Settings</h1>
      <p className="page-sub">
        Configure workspace appearance, connected accounts, browser permissions, and Gemini CLI execution.
      </p>

      <form onSubmit={handleSave}>
        <section className="settings-group">
          <h3>Appearance</h3>
          <div className="setting-row">
            <div>
              <strong>Color theme</strong>
              <span>Switch between Dusk slate dark mode and bone-well light mode.</span>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={onToggleTheme} type="button">
              Current: {theme === "dark" ? "Dark" : "Light"}
            </button>
          </div>
        </section>

        <section className="settings-group">
          <h3>Browser and computer use</h3>
          <div className="setting-row">
            <div>
              <strong>Chrome remote debugging port</strong>
              <span>Port used by Browser Use to attach to your laptop Chrome profile.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="text"
                aria-label="Chrome remote debugging port"
                className="input num"
                style={{ width: 110 }}
                value={cdpPort}
                onChange={(e) => setCdpPort(e.target.value)}
              />
              <button className="btn btn-ghost btn-sm" onClick={testCdpConnection} type="button">
                Test CDP
              </button>
            </div>
          </div>
          {cdpStatus && (
            <div className="muted-note" style={{ paddingBottom: 8 }}>{cdpStatus}</div>
          )}
          <div className="setting-row">
            <div>
              <strong>Test Computer Use guardrail</strong>
              <span>Verify whether click or destructive actions are permitted under current policy.</span>
            </div>
            <button
              className="btn btn-ghost btn-sm"
              type="button"
              onClick={async () => {
                const res = await fetch("/api/control/computer/evaluate", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ actionType: "format_disk" })
                });
                const data = await res.json();
                setCdpStatus(`Guardrail test (format_disk): allowed=${data.allowed} (${data.reason || "ok"})`);
              }}
            >
              Test guardrail
            </button>
          </div>
          <div className="setting-row">
            <div>
              <strong>Desktop action confirmation</strong>
              <span>Require approval before Computer Use sends mouse or keyboard input.</span>
            </div>
            <input
              type="checkbox"
              aria-label="Desktop action confirmation"
              checked={confirmDesktop}
              onChange={(e) => setConfirmDesktop(e.target.checked)}
            />
          </div>
        </section>

        <section className="settings-group">
          <h3>Background Gemini CLI and accounts</h3>
          <div className="setting-row">
            <div>
              <strong>Gemini CLI executable</strong>
              <span>Command or path invoked by background AI worker nodes.</span>
            </div>
            <input
              type="text"
              aria-label="Gemini CLI executable"
              className="input num"
              style={{ width: 200 }}
              value={geminiBinary}
              onChange={(e) => setGeminiBinary(e.target.value)}
            />
          </div>
          <div className="setting-row">
            <div>
              <strong>Google Workspace and social OAuth</strong>
              <span>Connect Gmail, Docs, Sheets, YouTube, LinkedIn, and Instagram credentials.</span>
            </div>
            <span className="signal-open">{envKeys.length > 0 ? `${envKeys.length} .env keys` : "Demo mode"}</span>
          </div>
        </section>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="btn btn-primary" type="submit">Save changes</button>
          {savedNotice && <span className="muted-note">{savedNotice}</span>}
        </div>
      </form>
    </main>
  );
}
