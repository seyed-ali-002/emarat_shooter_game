# Emarat Shooter Game — Architecture

## System Boundaries

```text
                    ┌───────────────────────┐
                    │ Blender 5.3.1 + MCP   │
                    │ DCC / Asset Authoring │
                    └───────────┬───────────┘
                                │ GLB/GLTF
                                ▼
┌─────────────────────┐   WebSocket   ┌──────────────────────┐
│ Three.js Client     │ ◄────────────► │ FastAPI Game Server  │
│ Render + Input + UI │                │ Authority + Match    │
└─────────────────────┘                └──────────────────────┘
```

Blender is an authoring system, not a runtime dependency of the deployed browser game.

## Repository Layout

```text
Codinto_Emarat_Game/
├── assets/
│   ├── reference/           # supplied source media
│   ├── blender/             # editable .blend production sources
│   │   ├── mansion/
│   │   ├── characters/
│   │   ├── weapons/
│   │   └── shared/
│   ├── maps/                # validated runtime map assets
│   ├── characters/          # validated runtime character assets
│   ├── weapons/             # validated runtime weapon assets
│   └── generated/           # ignored generated/cached data
├── docs/
├── scripts/blender/         # reproducible Blender/MCP setup
├── tools/blender-mcp/       # local MCP installation, ignored where appropriate
├── src/client/
├── src/server/
└── src/shared/
```

## Blender Architecture

### Authoring Layer

Blender contains editable geometry, rigs, animation actions, material graphs, reference images and production collections.

### Export Layer

The export layer validates:

- scale/orientation
- transforms
- normals/UVs
- material slots
- animation clips
- collision geometry
- LODs
- texture references

### Runtime Layer

Three.js loads the resulting GLB/GLTF and maps runtime metadata to gameplay systems.

## Client Domains

`core`, `renderer`, `scene`, `player`, `weapons`, `characters`, `maps`, `audio`, `ui`, `network`, `debug`.

## Server Domains

`app`, `lobby`, `match`, `players`, `weapons`, `bots`, `networking`, `config`.

## Asset Data Contract

Gameplay systems consume IDs and metadata, not arbitrary Blender object names.

Example conceptual contract:

```text
Asset ID
 ├── runtime path
 ├── type
 ├── scale
 ├── bounds
 ├── collision asset
 ├── LOD set
 ├── material set
 └── animation set (characters)
```

## Design Rules

1. Blender owns source asset authoring; Three.js owns runtime presentation.
2. FastAPI owns authoritative gameplay state.
3. Rendering code never owns authoritative game state.
4. Networking transport never contains gameplay rules.
5. Gameplay weapon/character definitions are data-driven and separate from Blender visuals.
6. Runtime collision geometry is independent from visual geometry when practical.
7. GLB/GLTF is the standard runtime interchange format.
8. Production assets pass validation before entering runtime directories.
9. Generated/cache files never become the source of truth.
10. Debug instrumentation can be disabled for production builds.

## Network Flow

```text
Input
  ↓
Client Input Buffer
  ↓ WebSocket
Server Tick
  ↓
Validation + Simulation
  ↓
Authoritative Snapshot/Event
  ↓
Client Reconciliation / Interpolation
  ↓
Three.js Runtime
  ↓
Render
```

## Stack

- DCC: Blender 5.3.1
- DCC automation: Blender MCP
- Client: TypeScript + Vite + Three.js + Rapier
- Server: Python 3.12 + FastAPI + WebSocket
- Runtime assets: GLB/GLTF
- Deployment/development: Docker Compose
- Automation: Makefile + project scripts
