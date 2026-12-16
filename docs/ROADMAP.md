# Emarat Shooter Game — Development Roadmap

## Phase 0 — Project Foundation
- Repository and directory structure.
- SRS, architecture and roadmap.
- TypeScript/Vite client scaffold.
- FastAPI server scaffold.
- Shared protocol/types.
- Development commands and environment documentation.

Exit: client and server boot independently.

## Phase 1 — Three.js FPS Prototype
- Renderer and scene.
- Pointer Lock.
- FPS camera.
- WASD movement.
- Jump/crouch/sprint.
- Collision/controller.
- Test arena.
- Debug HUD.

Exit: stable single-player movement at target FPS.

## Phase 2 — Mansion Reference & Greybox
- Add supplied photos/video under assets/reference.
- Extract frames when needed.
- Build greybox from reference.
- Define playable boundaries, spawns, combat lanes and cover.
- Define navigation data.
- Decide photogrammetry versus manual reconstruction per area.

Exit: complete greybox supports a TDM round.

## Phase 3 — Game-ready Mansion Asset
- Reconstruction.
- Retopology/optimization.
- UV/material pass.
- Collision mesh.
- LODs.
- Lighting.
- Performance profiling.
- GLB/GLTF runtime package.

Exit: visually coherent mansion at target performance.

## Phase 4 — Weapons & Combat
- Weapon data model.
- Assault rifle and pistol.
- Hitscan.
- Recoil and reload.
- Damage/death.
- Hit effects.
- Weapon audio.
- Character animations.

Exit: deterministic enough combat for networking.

## Phase 5 — Authoritative LAN Multiplayer
- WebSocket protocol.
- Lobby.
- Connect/disconnect.
- Server tick.
- Input snapshots.
- Authoritative state.
- Remote interpolation.
- Damage/score authority.
- Respawn.
- LAN configuration.

Exit: stable LAN TDM with multiple clients.

## Phase 6 — Bots & Match Systems
- Bot navigation/perception/combat.
- Team balancing.
- TDM rules.
- Scoreboard.
- Kill feed.
- Match timer.
- Start/end flow.

Exit: complete TDM from lobby to result.

## Phase 7 — Character & Loadout
- Operator selection.
- Cosmetic slots.
- Primary/secondary selection.
- Tactical/lethal items.
- Loadout UI.
- Local preference persistence.

Exit: player can select and spawn with a chosen loadout.

## Phase 8 — Polish & Optimization
- Audio, animation, lighting and VFX pass.
- UI polish.
- Network diagnostics.
- Performance settings.
- Memory profiling.
- Asset compression.
- Error handling.

Exit: stable vertical slice for external playtesting.

## Phase 9 — Expansion
Additional operators, weapons/attachments, Search & Destroy, Domination, Killcam, Replay, Spectator, advanced AI, destruction, weather/day-night and internet multiplayer.