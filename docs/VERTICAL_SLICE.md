# Vertical Slice 001 — Foundation

## Purpose

Build the smallest playable browser scene that demonstrates how the game's core pillars fit together. It should launch from a local development web server and run in a supported desktop browser. The slice should be intentionally tiny; it is not a miniature finished game.

## Required proof points

1. **3D pixel-art presentation**
   - Render real 3D geometry with a deliberately pixel-art visual treatment.
   - Keep the rendering approach configurable so resolution, texture filtering, and palette choices can be tuned later.
2. **Free player movement**
   - Move continuously through a small 3D test environment.
   - Do not constrain player movement to a tile or world grid.
3. **Isometric camera and character visibility**
   - Use an isometric camera.
   - Demonstrate walls/obstacles hiding what the character cannot see.
   - Camera occlusion/cutaway behavior must not reveal hidden enemies through walls.
4. **Tiny procedural environment**
   - Generate a small terrain/play area from a seed.
   - Keep generation deterministic for a given seed.
   - The first prototype may use simple placeholder geometry.
5. **Chunking experiment**
   - Keep the world data and generation boundaries separable from rendering.
   - Prototype 64 x 64 metre cells as a test configuration, not a permanent design decision.
   - Do not make visible seams or require buildings/roads to stop at cell borders.
6. **One modular building**
   - Assemble a small building from reusable structural pieces.
   - Allow at least one opening/entrance and a simple interior.
   - The modular grid is an asset-construction technique only; player movement remains free.
7. **One vehicle representation**
   - Include one simple vehicle placeholder in the world.
   - Treat modular vehicle construction as experimental; do not build a full vehicle customization system in this slice.
8. **Player condition prototype**
   - Track health for a small set of distinct body parts.
   - Demonstrate an injury and a broken-bone state as data/state changes.
   - No graphic injury presentation is needed.
9. **Virus/infection data prototype**
   - Represent the latent virus as a world/player rule in a way consistent with the design baseline.
   - Keep the player's infection-related gameplay mechanic separate and clearly named until its exact meaning is clarified.
10. **Two zombie types**
    - Spawn one slow type and one fast type.
    - Give both a minimal, readable behavior loop.
    - Keep intelligence limited; do not invent detailed hive-mind mechanics.
11. **Tiny city sample**
    - Generate a very small road/block/building arrangement to prove the city-generation pipeline can connect to the environment system.
    - This is not a complete city generator.
12. **Basic persistence**
    - Save and reload the deterministic seed and a small number of world-state changes, such as a changed object state.

## Suggested acceptance checklist

- [ ] The game loads and runs in a browser from a local development server, without a desktop game-engine runtime.
- [ ] A player can move freely in the 3D scene.
- [ ] The scene reads visually as 3D pixel art.
- [ ] Isometric view is active.
- [ ] A wall blocks line of sight to an occluded test target.
- [ ] A seeded environment can be generated twice with matching layout.
- [ ] A modular building has an accessible interior.
- [ ] A vehicle placeholder exists in the generated scene.
- [ ] Body-part health, injury, and fracture states can be inspected in a debug UI.
- [ ] The latent-virus rule and player infection data are represented without contradicting the design baseline.
- [ ] Slow and fast zombie types are distinguishable and behave differently in movement speed.
- [ ] A tiny generated urban layout appears.
- [ ] A saved world can be loaded with its seed and test state intact.

## Explicitly out of scope for this slice

- A huge or geographically realistic city.
- A complete 1:1 open world.
- Full vehicle driving, repair, or modular customization.
- Full construction/building editor.
- Deep combat, crafting, loot, hunger, thirst, sleep, or progression systems unless separately approved.
- Fully simulated distant populations.
- Final art, final animation, final sound, or performance optimization for a large world.

## Implementation principle

Prefer replaceable systems and clear data boundaries over premature complexity. Every feature should have the smallest working proof first, with placeholders where art or detailed rules have not yet been defined.
