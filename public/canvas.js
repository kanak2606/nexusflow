export class FlowCanvas {
  constructor({ stageEl, nodeLayerEl, wireLayerEl, statsEl, onSelect }) {
    this.stageEl = stageEl;
    this.nodeLayerEl = nodeLayerEl;
    this.wireLayerEl = wireLayerEl;
    this.statsEl = statsEl;
    this.onSelect = onSelect;
    this.nodes = [];
    this.edges = [];
    this.selectedId = null;
    this.pendingFromId = null;
    this.zoom = 1;
    this._bindStageDrop();
  }

  _bindStageDrop() {
    this.stageEl.addEventListener("dragover", (e) => e.preventDefault());
    this.stageEl.addEventListener("drop", (e) => {
      e.preventDefault();
      const raw = e.dataTransfer.getData("application/json");
      if (!raw) return;
      const item = JSON.parse(raw);
      const rect = this.stageEl.getBoundingClientRect();
      const x = Math.round((e.clientX - rect.left + this.stageEl.scrollLeft) / this.zoom - 110);
      const y = Math.round((e.clientY - rect.top + this.stageEl.scrollTop) / this.zoom - 36);
      this.addNode({ ...item, x: Math.max(20, x), y: Math.max(20, y) });
    });
  }

  setZoom(nextZoom) {
    this.zoom = Math.min(1.5, Math.max(0.6, Number(nextZoom.toFixed(2))));
    this.nodeLayerEl.style.transform = `scale(${this.zoom})`;
    this.renderWires();
    return this.zoom;
  }

  load(flow) {
    this.nodes = (flow.nodes || []).map((n) => ({ ...n }));
    this.edges = (flow.edges || []).map((e) => ({ ...e }));
    this.selectedId = null;
    this.pendingFromId = null;
    this.render();
    this.onSelect(null);
  }

  clear() {
    this.load({ nodes: [], edges: [] });
  }

  addNode(item) {
    const id = `n${Date.now().toString(36).slice(-4)}${this.nodes.length + 1}`;
    const node = {
      id,
      type: item.id || item.type || "custom",
      title: item.title || "New Node",
      category: item.category || "action",
      x: item.x ?? 80 + this.nodes.length * 40,
      y: item.y ?? 100 + (this.nodes.length % 4) * 35,
      config: item.config || ""
    };
    this.nodes.push(node);
    this.selectedId = id;
    this.render();
    this.onSelect(node);
    return node;
  }

  updateSelected(patch) {
    const node = this.nodes.find((n) => n.id === this.selectedId);
    if (!node) return;
    Object.assign(node, patch);
    this.render();
  }

  deleteSelected() {
    if (!this.selectedId) return;
    this.nodes = this.nodes.filter((n) => n.id !== this.selectedId);
    this.edges = this.edges.filter((e) => e.from !== this.selectedId && e.to !== this.selectedId);
    this.selectedId = null;
    this.render();
    this.onSelect(null);
  }

  toJSON() {
    return { nodes: this.nodes, edges: this.edges };
  }

  render() {
    this.nodeLayerEl.innerHTML = "";
    for (const node of this.nodes) {
      const el = document.createElement("div");
      el.className = `flow-node${node.id === this.selectedId ? " selected" : ""}`;
      el.style.left = `${node.x}px`;
      el.style.top = `${node.y}px`;
      el.innerHTML = `
        <div class="port port-in" title="Input port"></div>
        <div class="node-head">
          <span class="mini-tag ${node.category}">${node.category}</span>
        </div>
        <div class="node-title"></div>
        <div class="node-desc"></div>
        <div class="port port-out" title="Click then click target input port"></div>
      `;
      el.querySelector(".node-title").textContent = node.title;
      el.querySelector(".node-desc").textContent = node.config || node.type;

      el.querySelector(".port-out").addEventListener("click", (e) => {
        e.stopPropagation();
        this.pendingFromId = node.id;
      });

      el.querySelector(".port-in").addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.pendingFromId && this.pendingFromId !== node.id) {
          const exists = this.edges.some((edge) => edge.from === this.pendingFromId && edge.to === node.id);
          if (!exists) {
            this.edges.push({ from: this.pendingFromId, to: node.id });
            this.renderWires();
            this._updateStats();
          }
          this.pendingFromId = null;
        }
      });

      el.addEventListener("mousedown", (e) => {
        if (e.target.classList.contains("port")) return;
        this.selectedId = node.id;
        this.onSelect(node);
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = node.x;
        const origY = node.y;

        const onMove = (moveEvent) => {
          node.x = Math.max(10, Math.round(origX + (moveEvent.clientX - startX) / this.zoom));
          node.y = Math.max(10, Math.round(origY + (moveEvent.clientY - startY) / this.zoom));
          el.style.left = `${node.x}px`;
          el.style.top = `${node.y}px`;
          this.renderWires();
        };

        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          this.render();
        };

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });

      this.nodeLayerEl.appendChild(el);
    }

    this.renderWires();
    this._updateStats();
  }

  renderWires() {
    this.wireLayerEl.innerHTML = "";
    for (const edge of this.edges) {
      const from = this.nodes.find((n) => n.id === edge.from);
      const to = this.nodes.find((n) => n.id === edge.to);
      if (!from || !to) continue;

      const x1 = (from.x + 220) * this.zoom;
      const y1 = (from.y + 42) * this.zoom;
      const x2 = to.x * this.zoom;
      const y2 = (to.y + 42) * this.zoom;
      const dx = Math.max(50, Math.abs(x2 - x1) * 0.5);

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "var(--wire)");
      path.setAttribute("stroke-width", "2.2");
      this.wireLayerEl.appendChild(path);
    }
  }

  _updateStats() {
    this.statsEl.textContent = `${this.nodes.length} nodes · ${this.edges.length} connections`;
  }
}
