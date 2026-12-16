# Emarat Shooter Game — Software Requirements Specification (SRS)

Version: 0.1.0
Status: Baseline / Pre-production

## Purpose

Browser-based 3D first-person shooter inspired by modern military FPS games. The first map is a small mansion (عمارت) reconstructed from supplied photographs and/or video references.

## Scope

- Three.js + TypeScript browser client.
- Small mansion combat map.
- LAN multiplayer through WebSocket.
- Authoritative FastAPI game server.
- Character selection/customization foundation.
- Primary and secondary weapons.
- Hitscan shooting, recoil, reload, damage and elimination.
- Team Deathmatch.
- Basic bots.
- HUD, scoreboard and kill feed.
- Character/weapon animation and positional audio foundation.
- Data-driven maps, characters, weapons and game modes.
- Asset pipeline for reference media, reconstructed geometry, GLB/GLTF and collision meshes.

Deferred: internet matchmaking, accounts/cloud progression, microtransactions, large open worlds, vehicles, full destruction, voice chat and advanced anti-cheat.

## Functional Requirements

### FR-01 Boot/Menu
Main menu shall expose LAN play/host, settings and character/loadout.

### FR-02 LAN
Support direct LAN connection to a host. Manual address/port is acceptable for the first implementation; automatic discovery is later.

### FR-03 Lobby
Show connected players, teams, ready state, character/loadout and match configuration.

### FR-04 Player Controller
Mouse look, WASD movement, sprint, crouch, jump, ground detection, acceleration/deceleration, FOV, basic head bob, weapon sway and recoil. Slide/prone/mantle are post-MVP.

### FR-05 Character
Unique ID, name, model, animation set, optional cosmetics and movement/health parameters. MVP: two operators.

### FR-06 Weapon
Data-driven damage, fire rate, magazine, reload, range, recoil, spread, aim mode, sound, muzzle flash, impact and animation. MVP: assault rifle and pistol.

### FR-07 Combat Authority
Client sends firing intent/input. Server validates and resolves damage/elimination. Client-provided damage, score or kill results are never authoritative.

### FR-08 TDM
Two teams, score limit, spawn points, respawn delay, timer, start/end state and team score.

### FR-09 Bots
Basic navigation, target detection, aim, shooting, reload and respawn. Cover/position logic can follow later.

### FR-10 Mansion Map
Use supplied references for visual/layout decisions. Include playable spaces, transitions, spawns, cover, collision, optimized materials/textures and LODs. Gameplay dimensions may adapt the reference for playability.

### FR-11 HUD
Crosshair, health, ammo, current weapon, team score, match timer, kill feed and scoreboard.

### FR-12 Audio
Weapons, reload, footsteps, surface variants, impacts, ambient mansion audio, UI sounds and positional audio.

### FR-13 Loadout
Character/operator, primary, secondary, tactical and lethal selection. MVP only exposes implemented options.

### FR-14 Persistence
Local settings/preferences are persisted locally; competitive state stays server-side.

### FR-15 Diagnostics
Development HUD shall expose FPS, RTT/ping, server tick, player count and network state.

## Non-functional Requirements

- Target stable 60 FPS on the reference development machine at MVP quality.
- Fixed server simulation tick with interpolation/prediction where appropriate.
- Compact/versioned network messages.
- Server authority over position validation, weapon fire, damage, health, death, score and match phase.
- Modular TypeScript client and separated FastAPI transport/simulation/domain layers.
- Client is untrusted for competitive state.
- GLB/GLTF, compressed textures, LOD and culling should be used for runtime efficiency.

## Mansion Reconstruction Pipeline

1. Catalog supplied photos/video.
2. Extract useful video frames.
3. Clean/align references.
4. Use photogrammetry where useful.
5. Produce source mesh.
6. Retopologize/simplify.
7. Generate UVs/materials/textures.
8. Create separate collision mesh.
9. Generate LODs.
10. Export GLB/GLTF.
11. Validate scale/orientation/pivots.
12. Integrate in Three.js.
13. Add spawn/cover/navigation metadata.
14. Profile performance.

Reference assets must have appropriate usage/redistribution rights.

## MVP Acceptance Criteria

A host can start the local server; two or more browsers can join on LAN; players can select a character/loadout; spawn in the mansion; move and aim; fire/reload; receive authoritative damage; eliminate and respawn; update TDM score; use bots; see authoritative HUD state; finish a match by score/time; and start the project from documented commands.

## Risks

Photogrammetry can be too dense for browsers; browser memory/performance differs from native engines; real-time FPS networking requires careful synchronization; browser audio requires user interaction; web-sourced assets may have restrictive licenses; Three.js is a renderer rather than a complete FPS engine.

## Future

Search & Destroy, Domination, Free For All, Killcam, Replay, Spectator, attachments, perks, progression, advanced AI, destruction, weather/day-night, vehicles, voice chat and internet multiplayer.