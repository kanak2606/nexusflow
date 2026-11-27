import React, { useState } from "react";

const TOUR_ITEMS = [
  {
    key: "youtube",
    title: "YouTube faceless studio",
    desc: "Discover trending topics, draft narration scripts with scene cues, and stage upload metadata.",
    steps: [
      { label: "Trend radar", detail: "Scans rising niche topics", state: "Matched" },
      { label: "Gemini CLI worker", detail: "Writes 55s narration script", state: "Matched" },
      { label: "YouTube uploader", detail: "Prepares title, tags, and slot", state: "Open" }
    ]
  },
  {
    key: "linkedin",
    title: "LinkedIn and Sheets tracker",
    desc: "Read topic rows from Google Sheets, draft concise posts via Gemini CLI, and stage publishing.",
    steps: [
      { label: "Google Sheets", detail: "Reads Topics!A2:C10", state: "Matched" },
      { label: "Gemini CLI worker", detail: "Drafts 3-takeaway post", state: "Matched" },
      { label: "LinkedIn publisher", detail: "Queues scheduled post", state: "Open" }
    ]
  },
  {
    key: "browser",
    title: "Browser and Instagram sync",
    desc: "Inspect pages in your laptop Chrome session, extract insights, and stage Instagram carousels.",
    steps: [
      { label: "Chrome CDP 9222", detail: "Reads live tab context", state: "Matched" },
      { label: "Gemini CLI worker", detail: "Summarizes 5 carousel slides", state: "Matched" },
      { label: "Instagram stager", detail: "Formats caption and tags", state: "Open" }
    ]
  },
  {
    key: "github",
    title: "GitHub skill sync",
    desc: "Match community SKILL.md workflows from GitHub to your goal and attach them as nodes.",
    steps: [
      { label: "Skill matcher", detail: "Queries local and GitHub skills", state: "Matched" },
      { label: "Gemini CLI worker", detail: "Runs matched skill steps", state: "Matched" },
      { label: "Git commit and push", detail: "Updates target repository", state: "Open" }
    ]
  }
];

export default function LandingView({ onOpenStudio, onLoadTemplate, onOpenConnectors }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TOUR_ITEMS[activeIndex];

  return (
    <main>
      <section className="hero-banner">
        <img
          className="hero__photo"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Conwy_Estuary_at_dusk_-_geograph.org.uk_-_4556293.jpg/1280px-Conwy_Estuary_at_dusk_-_geograph.org.uk_-_4556293.jpg"
          alt="A calm estuary at dusk under an amber sky with moored boats and dark hills"
        />
        <div className="hero__scrim" />
        <div className="container hero-grid">
          <div>
            <h1 className="hero-title">Run agents across your browser and apps.</h1>
            <p className="hero-copy">
              Connect Gemini CLI workers, Google Workspace, social publishing, and Chrome control on one canvas.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={onOpenStudio} type="button">
                Open studio
              </button>
              <button className="btn btn-ghost-day" onClick={onOpenConnectors} type="button">
                View connectors
              </button>
            </div>
          </div>

          <div className="glass">
            <div className="glass-head">
              <strong>YouTube faceless studio</strong>
              <span className="signal-matched num">3 steps</span>
            </div>
            <div className="glass-row">
              <div>
                <strong>Trend radar</strong>
                <span>Finds rising topics on schedule</span>
              </div>
              <span className="signal-matched">Matched</span>
            </div>
            <div className="glass-row">
              <div>
                <strong>Script and scene worker</strong>
                <span>Runs Gemini CLI in the background</span>
              </div>
              <span className="signal-matched">Matched</span>
            </div>
            <div className="glass-row">
              <div>
                <strong>YouTube uploader</strong>
                <span>Stages title, tags, and upload slot</span>
              </div>
              <span className="signal-open">Ready</span>
            </div>
          </div>
        </div>
      </section>

      <section className="slate-band">
        <div className="container">
          <div className="section-head">
            <h2>Starter pipelines</h2>
            <p>Select a workflow to inspect its steps or open it in the studio.</p>
          </div>

          <div className="tour-grid">
            <div className="tour-list">
              {TOUR_ITEMS.map((item, idx) => (
                <button
                  key={item.key}
                  className={`tour-item ${idx === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                  type="button"
                >
                  <div className="tour-item-head">
                    <span className="tour-dot" />
                    <span>{item.title}</span>
                  </div>
                  {idx === activeIndex && <p>{item.desc}</p>}
                </button>
              ))}
            </div>

            <div className="glass">
              <div className="glass-head">
                <strong>{current.title}</strong>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    current.key === "github" ? onOpenStudio() : onLoadTemplate(current.key)
                  }
                  type="button"
                >
                  Open in studio
                </button>
              </div>
              {current.steps.map((step) => (
                <div key={step.label} className="glass-row">
                  <div>
                    <strong>{step.label}</strong>
                    <span>{step.detail}</span>
                  </div>
                  <span className={step.state === "Matched" ? "signal-matched" : "signal-open"}>
                    {step.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-colophon">
        <div className="footer-inner">
          <span>NexusFlow</span>
          <span>
            Photographs:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Conwy_Estuary_at_dusk_-_geograph.org.uk_-_4556293.jpg">
              Matt Harrop
            </a>{" "}
            (CC BY-SA 2.0, Wikimedia Commons)
          </span>
        </div>
      </footer>
    </main>
  );
}
