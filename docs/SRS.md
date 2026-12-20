# Emarat Shooter Game — Software Requirements Specification

Version: 0.2.0
Status: Production pipeline baseline

## Purpose

Emarat Shooter is a browser-based 3D first-person shooter with LAN multiplayer. The project uses Blender as the dedicated DCC pipeline for production-quality environments, characters and weapons, Three.js as the browser runtime, and FastAPI/WebSocket as the authoritative multiplayer backend.

## Scope

- Three.js + TypeScript browser client.
- Blender 5.3.1 asset authoring pipeline.
- Blender MCP automation for repeatable DCC operations.
- Small mansion combat map reconstructed from supplied references.
- Production-quality characters and weapons.
- LAN multiplayer through WebSocket.
- Authoritative FastAPI game server.
- Character selection and loadout foundation.
- Hitscan shooting, recoil, reload, damage and elimination.
- Team Deathmatch.
- Basic bots.
- HUD, scoreboard and kill feed.
- Positional audio foundation.
- GLB/GLTF runtime asset pipeline with collision and LODs.

Deferred: internet matchmaking, accounts/cloud progression, microtransactions, large open worlds, vehicles, full destruction, voice chat and advanced anti-cheat.

## System Responsibilities

### Blender

Owns editable 3D source assets, modeling, sculpt/detail work, UVs, PBR materials, baking, rigs, animation and runtime export.

### Three.js Client

Owns rendering, local input, camera, presentation, runtime asset loading, client-side prediction/interpolation and UI.

### FastAPI Server

Owns authoritative player state, movement validation, weapon validation, damage, death, score, teams, match state and bot/gameplay authority.

## Functional Requirements

### FR-01 Boot/Menu
Main menu exposes LAN play/host, settings and character/loadout.

### FR-02 LAN
Support direct LAN connection to a host. Manual address/port is acceptable for MVP.

### FR-03 Lobby
Show connected players, teams, ready state, character/loadout and match configuration.

### FR-04 Player Controller
Mouse look, WASD movement, sprint, crouch, jump, ground detection, acceleration/deceleration, FOV, basic head bob, weapon sway and recoil. Slide/prone/mantle are post-MVP.

### FR-05 Character
Unique ID, name, production GLB model, animation set, weapon sockets and movement/health parameters. MVP: two operators.

### FR-06 Weapon
Data-driven gameplay definition plus production Blender/GLB visual asset. Includes damage, fire rate, magazine, reload, range, recoil, spread, aim mode, sound, muzzle flash, impact and animation hooks. MVP: assault rifle and pistol.

### FR-07 Combat Authority
Client sends firing intent/input. Server validates and resolves damage/elimination. Client-provided damage, score or kill results are never authoritative.

### FR-08 TDM
Two teams, score limit, spawn points, respawn delay, timer, start/end state and team score.

### FR-09 Bots
Basic navigation, target detection, aim, shooting, reload and respawn.

### FR-10 Mansion
The mansion must use supplied references for layout and visual decisions, while adapting dimensions when necessary for gameplay. It includes playable spaces, transitions, spawns, cover, collision, optimized materials, LODs and navigation metadata.

### FR-11 Asset Production
Every production map/character/weapon passes a Blender pipeline: reference → blockout → production model → UV/PBR → optimization → collision/LOD → GLB export → Three.js validation.

### FR-12 Character Animation
MVP character assets provide idle, walk, run, sprint, crouch, jump/fall, fire, reload, hit reaction and death animations.

### FR-13 Weapon Presentation
MVP weapons provide first-person presentation, muzzle point, magazine/attachment points, fire/reload/switch animation hooks and optimized runtime geometry.

### FR-14 HUD
Crosshair, health, ammo, current weapon, team score, match timer, kill feed, scoreboard and damage direction.

### FR-15 Audio
Weapons, reload, footsteps, surface variants, impacts, mansion ambience, UI sounds and positional audio.

### FR-16 Loadout
Character/operator, primary, secondary, tactical and lethal selection. MVP only exposes implemented options.

### FR-17 Diagnostics
Development HUD exposes FPS, RTT/ping, server tick, player count and network state.

## Non-functional Requirements

- Target stable 60 FPS on the reference development machine at MVP quality.
- Asset budgets must be defined per map, character and weapon class.
- GLB/GLTF, PBR textures, LOD and culling should be used for runtime efficiency.
- Separate visual and collision geometry when practical.
- Fixed server simulation tick with interpolation/prediction where appropriate.
- Compact/versioned network messages.
- Server authority over competitive state.
- Blender must not be required on end-user machines to run the browser build.

## Mansion Reconstruction Requirements

1. Catalog supplied photos/video.
2. Extract useful frames.
3. Establish metric scale.
4. Build gameplay greybox in Blender.
5. Approve traversal/sightlines.
6. Produce modular production geometry.
7. Retopologize/simplify where required.
8. UV and create PBR materials.
9. Bake high-poly detail when beneficial.
10. Create collision meshes.
11. Create LODs.
12. Export GLB/GLTF.
13. Integrate and validate in Three.js.
14. Add spawn/cover/navigation metadata.
15. Profile performance.

## Asset Acceptance

A map/character/weapon is production-ready only when:

- scale and orientation are correct;
- materials/textures load correctly in Three.js;
- collision is correct;
- LODs work where defined;
- animations work for skinned assets;
- file size and memory usage fit the budget;
- the result is visually consistent with approved references.

## MVP Acceptance Criteria

A host can start the local server; two or more browsers can join on LAN; players can select a production character/loadout; spawn in the production mansion; move and aim; fire/reload; receive authoritative damage; eliminate and respawn; update TDM score; use bots; see authoritative HUD state; finish a match by score/time; and start the project from documented commands.

## Risks

Photogrammetry or high-detail Blender scenes can exceed browser memory/performance budgets. WebGL has stricter runtime constraints than offline rendering. Asset licensing must be verified. Real-time FPS networking requires careful synchronization. Blender is a DCC tool and cannot replace runtime gameplay architecture.

## Future

Search & Destroy, Domination, Free For All, Killcam, Replay, Spectator, attachments, perks, progression, advanced AI, destruction, weather/day-night, vehicles, voice chat and internet multiplayer.
