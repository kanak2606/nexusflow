import { CONNECTORS, TEMPLATES } from "/templates.js";
import { FlowCanvas } from "/canvas.js";

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const landingView = document.getElementById("landing-view");
const studioView = document.getElementById("studio-view");
const studioControls = document.getElementById("studio-controls");
const navLinks = document.querySelectorAll(".nav-link");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("nexusflow-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
}

applyTheme(localStorage.getItem("nexusflow-theme") || "light");
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

function switchView(view) {
  const isStudio = view === "studio";
  landingView.hidden = isStudio;
  studioView.hidden = !isStudio;
  studioControls.hidden = !isStudio;
  navLinks.forEach((btn) => btn.classList.toggle("active", btn.dataset.view === view));
}

navLinks.forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));
document.getElementById("nav-brand").addEventListener("click", () => switchView("landing"));
document.getElementById("launch-studio-btn").addEventListener("click", () => switchView("studio"));

// Inspector elements
const inspectorEmpty = document.getElementById("inspector-empty");
const inspectorForm = document.getElementById("inspector-form");
const titleInput = document.getElementById("node-title-input");
const categoryInput = document.getElementById("node-category-input");
const configInput = document.getElementById("node-config-input");

const canvas = new FlowCanvas({
  stageEl: document.getElementById("canvas-stage"),
  nodeLayerEl: document.getElementById("node-layer"),
  wireLayerEl: document.getElementById("wire-layer"),
  statsEl: document.getElementById("canvas-stats"),
  onSelect: (node) => {
    inspectorEmpty.hidden = Boolean(node);
    inspectorForm.hidden = !node;
    if (node) {
      titleInput.value = node.title;
      categoryInput.value = node.category;
      configInput.value = node.config;
    }
  }
});

titleInput.addEventListener("input", () => canvas.updateSelected({ title: titleInput.value }));
configInput.addEventListener("input", () => canvas.updateSelected({ config: configInput.value }));
document.getElementById("delete-node-btn").addEventListener("click", () => canvas.deleteSelected());

// Default template on initial load
canvas.load(TEMPLATES.linkedin);

// Template loading
const templateSelect = document.getElementById("template-select");
templateSelect.addEventListener("change", () => {
  if (TEMPLATES[templateSelect.value]) {
    canvas.load(TEMPLATES[templateSelect.value]);
  }
});

document.getElementById("try-youtube-btn").addEventListener("click", () => {
  canvas.load(TEMPLATES.youtube);
  switchView("studio");
});

document.querySelectorAll("[data-load-template]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.loadTemplate;
    if (TEMPLATES[key]) {
      canvas.load(TEMPLATES[key]);
      switchView("studio");
    }
  });
});

// Connectors palette
const connectorList = document.getElementById("connector-list");
function renderConnectors(filter = "") {
  connectorList.innerHTML = "";
  const q = filter.trim().toLowerCase();
  for (const item of CONNECTORS) {
    if (q && !`${item.title} ${item.desc}`.toLowerCase().includes(q)) continue;
    const el = document.createElement("div");
    el.className = "palette-item";
    el.draggable = true;
    el.innerHTML = `<strong></strong><small></small>`;
    el.querySelector("strong").textContent = item.title;
    el.querySelector("small").textContent = item.desc;
    el.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("application/json", JSON.stringify(item));
    });
    el.addEventListener("click", () => canvas.addNode(item));
    connectorList.appendChild(el);
  }
}
renderConnectors();
document.getElementById("connector-search").addEventListener("input", (e) => renderConnectors(e.target.value));

// Sidebar tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => (p.hidden = true));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).hidden = false;
  });
});

// GitHub Skill Sync search
const skillResults = document.getElementById("skill-results");
document.getElementById("skill-search-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = document.getElementById("skill-query").value.trim();
  if (!q) return;
  skillResults.innerHTML = `<p class="muted-note">Searching GitHub skills for "${q}"...</p>`;
  try {
    const res = await fetch(`/api/skills/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    skillResults.innerHTML = "";
    if (!data.skills?.length) {
      skillResults.innerHTML = `<p class="muted-note">No matching skills found.</p>`;
      return;
    }
    for (const skill of data.skills) {
      const el = document.createElement("div");
      el.className = "palette-item";
      el.innerHTML = `<strong></strong><small></small>`;
      el.querySelector("strong").textContent = skill.name;
      el.querySelector("small").textContent = `${skill.source} · ${skill.description}`;
      el.addEventListener("click", () => {
        canvas.addNode({
          id: "github-skill",
          title: skill.name,
          category: "ai",
          config: `skill: ${skill.name}\nsource: ${skill.source}`
        });
      });
      skillResults.appendChild(el);
    }
  } catch (err) {
    skillResults.innerHTML = `<p class="muted-note">Error searching skills: ${err.message}</p>`;
  }
});

// Zoom & toolbar
const zoomLabel = document.getElementById("zoom-label");
document.getElementById("zoom-in-btn").addEventListener("click", () => {
  zoomLabel.textContent = `${Math.round(canvas.setZoom(canvas.zoom + 0.1) * 100)}%`;
});
document.getElementById("zoom-out-btn").addEventListener("click", () => {
  zoomLabel.textContent = `${Math.round(canvas.setZoom(canvas.zoom - 0.1) * 100)}%`;
});
document.getElementById("clear-canvas-btn").addEventListener("click", () => canvas.clear());

// Export JSON
document.getElementById("export-json-btn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(canvas.toJSON(), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nexusflow-workflow.json";
  a.click();
  URL.revokeObjectURL(url);
});

// Run Agent via backend Gemini CLI runner
const runStatus = document.getElementById("run-status");
const runLogs = document.getElementById("run-logs");
document.getElementById("run-workflow-btn").addEventListener("click", async () => {
  const flow = canvas.toJSON();
  runStatus.textContent = "Running";
  runLogs.textContent = "Dispatching workflow to background Gemini CLI agent...\n";
  try {
    const res = await fetch("/api/agent/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflow: flow })
    });
    const data = await res.json();
    runStatus.textContent = data.status || "Done";
    runLogs.textContent = data.logs?.join("\n") || JSON.stringify(data, null, 2);
  } catch (err) {
    runStatus.textContent = "Error";
    runLogs.textContent = `Execution failed: ${err.message}`;
  }
});
