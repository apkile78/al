# Game Design Baseline

This document records only ideas established by the creator in the initial design conversation. Suggestions from the assistant are not canon unless explicitly accepted.

## High concept

An original post-apocalyptic survival game. The world is fully 3D and targets 1:1 scale, while using a pixel-art visual presentation to reduce the amount of highly detailed 3D art required.

## Established direction

### Genre and setting
- Genre: survival.
- Setting: post-apocalyptic.
- The apocalypse is caused by a virus.

### Virus and zombies
- The virus is already present in everyone.
- A person's immune system normally fights/contains it.
- When someone's immune system cannot fight it, the virus only turns that person into a zombie after they are dead.
- There are two distinct zombie types: slow and fast.
- Zombie intelligence is fixed and limited: they are not completely stupid, but they are not smart in a human sense.
- Their behavior has been described as "like a hive mind but no hive." No specific communication, sensing, coordination, or distance rules have been defined.

### Player condition
- The player has separate health for different body parts.
- The player can suffer broken bones.
- The player can become infected.
- The exact body-part list, injury effects, recovery rules, and infection mechanics are not yet defined.

### World and presentation
- Fully 3D world; not 2D sprites arranged to imitate 3D.
- Pixel art is the visual representation/style, partly to avoid spending all development time creating highly detailed 3D graphics.
- The player should move freely in 3D.
- Target world scale is 1:1.
- Procedural map/world generation is desired.
- Camera direction is isometric.
- Visibility should respect what the player character can see; the camera should not reveal things hidden from the character.

## Ideas discussed but not finalized

These are possibilities, not decisions:
- 64 x 64 metre streaming cells versus no explicit chunk system.
- Handcrafted world pieces/chunks with procedural elements and procedural placement.
- Grid-built buildings and vehicles.
- A hybrid of modular and custom building/vehicle assets.
- Any particular city-generation method, city size, district layout, or building-generation rules.
- First-person camera as an optional mode.
- Specific engine, programming language, renderer, target platform, or art pipeline.

## Design guardrails

1. Do not silently promote suggestions into canon.
2. Keep the world fully 3D and player movement free; a construction grid, if later chosen, should not automatically impose grid movement.
3. Keep pixel-art presentation distinct from voxel/block construction. The game does not need to look like a block-building game.
4. Treat 1:1 scale as a world-design target, not proof that every object or simulation detail must be physically exhaustive in the first prototype.
5. Prefer small, testable implementations that can grow without locking in unapproved design choices.
