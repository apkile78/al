# Technical Decisions and Open Questions

## Confirmed constraints
- The world and gameplay are fully 3D.
- Pixel-art presentation is intended to reduce art-production workload.
- Player movement is free, not grid-based.
- Isometric camera with player-based visibility.
- Procedural world generation is a core goal.
- 1:1 scale is the target.
- The world should support separate body-part health, injuries, broken bones, and an infection-related system.
- Slow and fast zombies are distinct types.

## Not yet selected
- Game engine and version.
- Programming language.
- Target platform(s).
- Rendering pipeline for the 3D pixel-art look.
- Input/control scheme.
- Exact camera projection and angle.
- Exact visibility/fog-of-war rules and wall cutaway behavior.
- Whether 64 x 64 m cells are used, or whether another streaming/partitioning architecture is preferable.
- Whether procedural generation uses handcrafted chunks, modular assets, rules-based generation, or a hybrid.
- Whether buildings and vehicles are grid-assembled, custom models, or a mixture.
- Save format and persistence architecture.

## Questions to settle before engine-specific code
1. Which engine should this project use (for example, Godot, Unity, or another engine)?
2. Which platform should the first playable build target?
3. Should the initial camera be orthographic isometric, or a perspective camera tuned to look isometric?

## Architecture cautions
- A seamless world can still use internal streaming cells; technical partitioning need not be visible to the player.
- Generation regions, streaming cells, and simulation/AI update regions should be separate concepts.
- A structure may cross cell boundaries.
- Keep world coordinates in metres (or a consistent metre-equivalent unit) so 1:1 scale remains meaningful.
- Do not tie player movement to the modular building grid.
- Avoid committing to a final chunk size before profiling a representative scene.
- Treat the latent virus carried by everyone as separate from any as-yet-undefined player infection gameplay mechanic until the creator clarifies the relationship.
