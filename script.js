// script.js - Basic drag‑and‑drop and wiring stub for Chip Designer
// This is a minimal implementation focusing on component placement and persistence.

const canvas = document.getElementById('designCanvas');
const ctx = canvas.getContext('2d');

// Adjust canvas to fill its container
function resizeCanvas() {
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
  drawWires();
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let components = [];
let wires = [];

// Load saved state
function loadState() {
  const saved = localStorage.getItem('chipDesignerState');
  if (saved) {
    const { components: comps, wires: w } = JSON.parse(saved);
    components = comps || [];
    wires = w || [];
    renderComponents();
    drawWires();
  }
}

function saveState() {
  localStorage.setItem('chipDesignerState', JSON.stringify({ components, wires }));
}

// Render components as HTML elements positioned over the canvas
function renderComponents() {
  // Remove existing placed elements
  document.querySelectorAll('.placed-component').forEach(el => el.remove());
  components.forEach(comp => {
    const el = document.createElement('div');
    el.className = 'placed-component';
    el.dataset.id = comp.id;
    el.dataset.type = comp.type;
    el.textContent = comp.type;
    el.style.position = 'absolute';
    el.style.left = comp.x + 'px';
    el.style.top = comp.y + 'px';
    el.style.padding = '4px 8px';
    el.style.background = 'rgba(255,255,255,0.2)';
    el.style.borderRadius = '4px';
    el.style.cursor = 'move';
    el.style.userSelect = 'none';
    // Drag move within canvas
    let offsetX, offsetY;
    el.addEventListener('mousedown', e => {
      offsetX = e.offsetX;
      offsetY = e.offsetY;
      function onMouseMove(ev) {
        const rect = canvas.getBoundingClientRect();
        const newX = ev.clientX - rect.left - offsetX;
        const newY = ev.clientY - rect.top - offsetY;
        el.style.left = newX + 'px';
        el.style.top = newY + 'px';
        const c = components.find(c => c.id === comp.id);
        c.x = newX;
        c.y = newY;
        drawWires();
      }
      function onMouseUp() {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        saveState();
      }
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    });
    // Click for wiring
    el.addEventListener('click', e => {
      e.stopPropagation();
      if (!window.wireStart) {
        window.wireStart = comp.id;
        el.style.background = 'rgba(0,188,212,0.4)';
      } else {
        const startId = window.wireStart;
        const endId = comp.id;
        if (startId !== endId) {
          wires.push({ from: startId, to: endId });
          drawWires();
          saveState();
        }
        const startEl = document.querySelector(`[data-id="${startId}"]`);
        if (startEl) startEl.style.background = 'rgba(255,255,255,0.2)';
        window.wireStart = null;
      }
    });
    document.body.appendChild(el);
  });
}
  // Remove existing placed elements
  document.querySelectorAll('.placed-component').forEach(el => el.remove());
  components.forEach(comp => {
    const el = document.createElement('div');
    el.className = 'placed-component';
    el.dataset.id = comp.id;
    el.dataset.type = comp.type;
    el.textContent = comp.type;
    el.style.position = 'absolute';
    el.style.left = comp.x + 'px';
    el.style.top = comp.y + 'px';
    el.style.padding = '4px 8px';
    el.style.background = 'rgba(255,255,255,0.2)';
    el.style.borderRadius = '4px';
    el.style.cursor = 'move';
    el.style.userSelect = 'none';
    document.body.appendChild(el);
    // Drag move within canvas
    let offsetX, offsetY;
    el.addEventListener('mousedown', e => {
      offsetX = e.offsetX;
      offsetY = e.offsetY;
      function onMouseMove(ev) {
        const rect = canvas.getBoundingClientRect();
        const newX = ev.clientX - rect.left - offsetX;
        const newY = ev.clientY - rect.top - offsetY;
        el.style.left = newX + 'px';
        el.style.top = newY + 'px';
        // Update component data
        const c = components.find(c => c.id === comp.id);
        c.x = newX;
        c.y = newY;
        drawWires();
      }
      function onMouseUp() {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        saveState();
      }
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    });
  });
}

// Simple wire drawing (straight line between component centers)
function drawWires() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#00bcd4';
  ctx.lineWidth = 2;
  wires.forEach(w => {
    const src = components.find(c => c.id === w.from);
    const tgt = components.find(c => c.id === w.to);
    if (src && tgt) {
      ctx.beginPath();
      ctx.moveTo(src.x + 30, src.y + 15);
      ctx.lineTo(tgt.x + 30, tgt.y + 15);
      ctx.stroke();
    }
  });
}

// Handle drop from toolbar
function setupDragAndDrop() {
  const toolbarComponents = document.querySelectorAll('.toolbar .component');
  toolbarComponents.forEach(el => {
    el.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', el.dataset.type);
    });
  });
  canvas.addEventListener('dragover', e => e.preventDefault());
  canvas.addEventListener('drop', e => {
    e.preventDefault();
    const type = e.dataTransfer.getData('text/plain');
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now().toString();
    components.push({ id, type, x, y });
    renderComponents();
    drawWires();
    saveState();
  });
}

// Simple UI for exporting/importing JSON design
function setupExportImport() {
  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const fileInput = document.getElementById('fileInput');
  exportBtn.addEventListener('click', () => {
    const data = JSON.stringify({ components, wires }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chip-design.json';
    a.click();
    URL.revokeObjectURL(url);
  });
  importBtn.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try { const obj = JSON.parse(ev.target.result); components = obj.components || []; wires = obj.wires || []; renderComponents(); drawWires(); saveState(); }
      catch (err) { alert('Invalid design file'); }
    };
    reader.readAsText(file);
  });
}

// Simulate button (stub)
function setupSimulation() {
  const simulateBtn = document.getElementById('simulateBtn');
  simulateBtn.addEventListener('click', () => {
    alert('Simulation feature coming soon!');
  });
}

// Initialize everything
function init() {
  setupDragAndDrop();
  setupExportImport();
  setupSimulation();
  loadState();
}

init();
