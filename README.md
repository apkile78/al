# Project AL

An original post-apocalyptic survival game built as a custom browser game. The world is fully 3D with a pixel-art presentation.

## Run the prototype

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Build a production bundle with `npm run build`; preview it with `npm run preview`.

## Current prototype

The first implementation milestone is a custom WebGL 2 renderer running in the browser. It currently draws a low-resolution 3D blockout scene, an isometric-style follow camera, and a player placeholder with continuous WASD/arrow-key movement.

This is a technical foundation, not yet the complete vertical slice. World generation, collision, visibility/occlusion, buildings, vehicles, zombies, body-part condition, and persistence remain to be implemented.

## Project direction

- Browser-first; no desktop game-engine runtime.
- Custom engine and gameplay systems; no Unity, Unreal, or Godot.
- TypeScript and WebGL 2 for the initial implementation.
- Free 3D player movement and a 1:1 world-scale target.
- Procedural world generation and character-based visibility are core goals.

## Design documents

- [Game design baseline](docs/GAME_DESIGN.md)
- [Vertical-slice scope](docs/VERTICAL_SLICE.md)
- [Technical decisions](docs/TECHNICAL_DECISIONS.md)
