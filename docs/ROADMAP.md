# Emarat Shooter Game — Development Roadmap

The project is a browser FPS with a dedicated Blender DCC pipeline. Blender is used for production-quality maps, environments, characters and weapons; Three.js is the runtime renderer; FastAPI is the authoritative multiplayer backend.

## Phase 0 — Foundation & DCC Toolchain

- Repository and directory structure.
- SRS, architecture and task management.
- Vite + TypeScript client scaffold.
- FastAPI server scaffold.
- Shared protocol/types.
- Docker/Make development workflow.
- Blender 5.3.1 local toolchain.
- Blender MCP installation and Codex integration.
- Standard Blender source/runtime asset directories.

**Exit:** client/server boot, Blender launches through the project tooling, and MCP can inspect/control a live Blender scene.

## Phase 1 — Reference & Gameplay Blockout

- Catalog mansion photos/video.
- Extract and annotate useful frames.
- Establish metric scale.
- Build the mansion greybox in Blender.
- Define rooms, doors, stairs and traversal boundaries.
- Define combat lanes, cover and spawn candidates.
- Validate the greybox in Three.js.

**Exit:** the complete mansion is playable as a low-detail TDM blockout.

## Phase 2 — FPS Runtime Foundation

- Three.js game loop/render pipeline.
- Pointer Lock and FPS camera.
- WASD movement, sprint, crouch and jump.
- Gravity and collision/controller layer.
- Server-side player simulation.
- Shared input/state contracts.

**Exit:** local movement is stable and the client/server player model is ready for multiplayer.

## Phase 3 — Environment Production in Blender

- Modular mansion modeling.
- High-poly detail where useful.
- Low-poly runtime meshes.
- UV layout.
- PBR materials.
- Baked normal/AO/detail maps.
- Separate collision meshes.
- LOD hierarchy.
- Lighting/reference pass.
- GLB runtime exports.

**Exit:** production-quality mansion is integrated in Three.js without breaking gameplay traversal.

## Phase 4 — Character Production in Blender

- Operator modeling and cleanup.
- Retopology/optimization.
- UV/PBR materials.
- Rigging and skinning.
- Weapon sockets.
- Idle/walk/run/sprint/crouch/jump/fire/reload/hit/death animations.
- LODs and runtime export.
- Three.js character loader and animation state machine.

**Exit:** at least two production-ready operators can spawn, animate and hold the game's weapons.

## Phase 5 — Weapon Production & Combat

- Blender rifle and pistol production assets.
- First-person presentation meshes.
- Muzzle/magazine/attachment sockets.
- Weapon materials and animation clips.
- Data-driven weapon schema.
- Fire/reload/switch/ADS/recoil/sway.
- Server fire-rate/ammo/hit/damage authority.
- Impact/muzzle effects and audio hooks.

**Exit:** production-quality rifle and pistol work end-to-end in an authoritative combat loop.

## Phase 6 — Authoritative LAN Multiplayer

- WebSocket transport.
- Lobby/session lifecycle.
- Input snapshots.
- Server tick and authoritative state.
- Remote interpolation.
- Prediction/reconciliation hooks.
- Damage/score authority.
- Respawn and disconnect handling.

**Exit:** multiple browsers can play the mansion over LAN with synchronized player state.

## Phase 7 — Bots & Match Systems

- Navigation data derived from the Blender map.
- Bot perception and combat.
- Team assignment.
- TDM rules.
- Spawn/respawn.
- Scoreboard and kill feed.
- Match timer/start/end flow.

**Exit:** a complete TDM match works from lobby to result with human players and bots.

## Phase 8 — UI, Audio & Presentation

- Character/loadout selection.
- Main menu and LAN lobby.
- HUD and diagnostics.
- Weapon, footstep and mansion audio.
- Positional audio.
- VFX and hit feedback.
- Lighting/presentation polish.

**Exit:** the vertical slice is understandable and presentable without debug tooling.

## Phase 9 — Optimization & Release Hardening

- Blender asset budgets and validation.
- Texture compression and sizing.
- GLB optimization.
- LOD/culling/instancing review.
- Client GPU/CPU profiling.
- Server tick/network profiling.
- Memory and loading-time profiling.
- Error/reconnect handling.
- Clean-checkout Docker verification.
- LAN two-player acceptance.

**Exit:** reproducible MVP release at target performance.

## Phase 10 — Expansion

Additional operators, weapons/attachments, Search & Destroy, Domination, Free For All, advanced AI, destruction, weather/day-night, spectator/replay and internet multiplayer.
