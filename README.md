# Chip Designer

## Overview
A lightweight, premium‑styled web application that lets you design simple electronic circuits.

- **Drag‑and‑drop** components from the toolbar onto the canvas.
- **Click‑to‑connect** two components to create a wire.
- **Export / Import** designs as JSON.
- **Simulation stub** – a placeholder that will be replaced by a real logic simulator later.
- **Responsive UI** with dark‑mode glassmorphism and smooth micro‑animations.

## Project Structure
```
chip-designer/
├─ index.html          # Entry point and layout
├─ style.css           # Premium UI styling
├─ script.js           # Core interaction logic
└─ README.md           # This file
```

## Getting Started
1. Open `index.html` in a modern browser (Chrome, Edge, Firefox).
2. Drag components (AND, OR, NOT, etc.) from the left toolbar onto the canvas.
3. Click a component to start a wire, then click a second component to finish the connection.
4. Move components by dragging them directly on the canvas.
5. Use **Export Design** to download the JSON file, and **Import Design** to load a previously saved circuit.
6. Click **Run Simulation** – currently shows an alert placeholder.

## Development
The app uses only vanilla HTML, CSS, and JavaScript. No build tools are required.
- To modify the UI, edit `style.css`.
- To extend functionality (e.g., real simulation), edit `script.js`.

## Future Enhancements (planned)
- Real logical simulation engine.
- Additional component types (resistors, capacitors, microcontrollers).
- Undo/Redo stack.
- Keyboard shortcuts and context menus.

Enjoy designing!