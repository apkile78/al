# Project AL

An original post-apocalyptic survival game built around a fully 3D world presented in a pixel-art visual style.

## Status

Pre-production foundation. The repository was empty when work began, so this first milestone establishes the design baseline and a deliberately small vertical-slice target before choosing an engine or committing to implementation-specific architecture.

## Current direction

- Survival game in an original post-apocalyptic setting.
- A virus is present in everyone; people whose immune systems fail to contain it become zombies after death.
- Two distinct zombie types: slow and fast.
- Zombie intelligence is limited and fixed: not entirely stupid, but not human-level intelligent. Their behavior has been described as hive-mind-like without a hive; the exact mechanics are intentionally undefined.
- Fully 3D world and free player movement, presented through a 3D pixel-art visual style to keep asset production manageable.
- Target world scale is 1:1.
- Procedural world generation is a core goal.
- Camera direction: isometric, with visibility restricted by what the player character can see.
- Player condition includes separate body-part health, injuries, broken bones, and an infection-related system. The exact relationship between the player's infection mechanic and the latent virus carried by everyone still needs design clarification.

## First vertical slice

The first playable prototype should prove a tiny, connected example of the game's major pillars: 3D pixel-art presentation, free movement, isometric line of sight, a small generated environment, a modular building, a vehicle representation, basic body-part condition, and both zombie types.

This is a proof of integration, not a content-complete game. Details marked undecided in the design documents must not be silently treated as final decisions.

## Documentation

- [Game design baseline](docs/GAME_DESIGN.md)
- [Vertical-slice scope](docs/VERTICAL_SLICE.md)
- [Technical decisions and open questions](docs/TECHNICAL_DECISIONS.md)
