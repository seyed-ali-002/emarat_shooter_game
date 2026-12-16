# Emarat Shooter Game — Architecture

## Repository Layout

Codinto_Emarat_Game/
  docs/                  SRS, roadmap, architecture
  assets/reference/      supplied mansion photos/videos
  assets/maps/           game-ready map assets
  assets/characters/     GLB/GLTF character assets
  assets/weapons/        GLB/GLTF weapon assets
  src/client/            browser game
  src/server/            authoritative game server
  src/shared/            protocol, schemas and constants

## Client Domains

core, renderer, scene, player, weapons, characters, maps, audio, ui, network and debug.

## Server Domains

app, lobby, match, players, weapons, bots, networking and config.

## Design Rules

1. Rendering code must not own authoritative game state.
2. Networking transport must not contain gameplay rules.
3. Weapons, characters and maps are data-driven.
4. Client messages describe intent; server messages describe authoritative outcomes.
5. Runtime map assets are separated from source/reference media.
6. Collision geometry is independent from visual geometry when practical.
7. Network messages are versionable.
8. Debug instrumentation can be disabled for production builds.

## Initial Network Flow

Input -> Client Network Buffer -> WebSocket -> Server Tick -> Validation + Simulation -> Authoritative Snapshot/Event -> Client Reconciliation/Interpolation -> Render.

## Stack

Three.js + TypeScript + Vite on the client; Rapier for client-side physics/controller support; FastAPI + WebSocket on the server; GLB/GLTF for runtime 3D assets.