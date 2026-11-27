import React, { useState } from "react";

export default function SettingsView({ theme, onToggleTheme }) {
  const [cdpPort, setCdpPort] = useState("9222");
  const [confirmDesktop, setConfirmDesktop] = useState(true);
  const [geminiBinary, setGeminiBinary] = useState("gemini");
  const [savedNotice, setSavedNotice] = useState("");

  function handleSave(e) {
    e.preventDefault();
    setSavedNotice("Settings saved locally.");
    setTimeout(() => setSavedNotice(""), 2500);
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
            <input
              type="text"
              className="input num"
              style={{ width: 110 }}
              value={cdpPort}
              onChange={(e) => setCdpPort(e.target.value)}
            />
          </div>
          <div className="setting-row">
            <div>
              <strong>Desktop action confirmation</strong>
              <span>Require approval before Computer Use sends mouse or keyboard input.</span>
            </div>
            <input
              type="checkbox"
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
            <span className="signal-open">Demo mode</span>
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
