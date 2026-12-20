# Emarat Shooter Game

Browser-based 3D LAN FPS inspired by modern military shooters. The project combines **Three.js** for the browser runtime, **FastAPI/WebSocket** for authoritative multiplayer, and **Blender 5.3.1** for production-quality maps, environments, characters and weapons.

## Project Direction

The first playable vertical slice is a small mansion reconstructed from supplied photo/video references. The mansion, operators and weapons are authored in Blender and exported as optimized GLB/GLTF assets for the browser.

## Core Stack

- DCC / 3D production: Blender 5.3.1
- DCC automation: Blender MCP
- Client: TypeScript, Vite, Three.js, Rapier
- Server: Python 3.12, FastAPI, WebSocket
- Runtime assets: GLB/GLTF
- Development/deployment: Docker Compose
- Automation: Makefile + project scripts

## Architecture

```text
References
    ↓
Blender 5.3.1 + MCP
    ↓ GLB/GLTF
Three.js Client  ⇄  FastAPI/WebSocket Server
    ↓                    ↓
Rendering/UI          Authority/Match/Bots
```

Blender is an authoring tool, not a production runtime dependency.

## Repository Structure

```text
assets/
├── reference/          # supplied photos, videos and visual references
├── blender/            # editable Blender source scenes
│   ├── mansion/
│   ├── characters/
│   ├── weapons/
│   └── shared/
├── maps/               # validated runtime map GLB/GLTF
├── characters/         # validated runtime character GLB/GLTF
├── weapons/            # validated runtime weapon GLB/GLTF
└── generated/          # ignored renders/bakes/cache

docs/
├── SRS.md
├── ARCHITECTURE.md
├── ROADMAP.md
├── BLENDER_PIPELINE.md
├── DEVELOPMENT.md
└── task-management/

scripts/blender/        # Blender + MCP setup and launcher
tools/blender-mcp/      # local MCP installation (ignored)
src/
├── client/             # Three.js browser runtime
├── server/             # FastAPI authoritative server
└── shared/             # shared protocol/types/constants
```

## Requirements

- Docker + Docker Compose
- Make
- Node.js 22+ / npm 10+
- Python 3.12+
- Blender 5.3.1 at `/mnt/1CEC9AE6EC9ABA0A/Blender/blender-5.3.1-linux-x64`

## Quick Start — Game

```bash
cp .env.example .env
make up
```

Client: `http://localhost:5173`

Server health: `http://localhost:8000/health`

For LAN play, use the host machine's LAN IP instead of `localhost`.

## Blender Setup

Install/update the pinned Blender MCP toolchain:

```bash
./scripts/blender/setup_mcp.sh
```

Start Blender with the MCP bridge:

```bash
./scripts/blender/start.sh
```

The bridge exposes the Blender add-on on `127.0.0.1:9876`. Codex is configured locally to launch the MCP server from the project's isolated Python 3.12 environment.

## Asset Workflow

```text
Reference
  ↓
Blender Greybox
  ↓
Gameplay Review
  ↓
Production Modeling
  ↓
UV + PBR + Baking
  ↓
Collision + LOD
  ↓
GLB Export
  ↓
Three.js Validation
  ↓
Runtime
```

The same pipeline is used for the mansion, characters and weapons, with character rigging/animation and first-person weapon presentation added where applicable.

## Native Development

```bash
make install
make client
```

In another terminal:

```bash
make server
```

Checks:

```bash
make check
```

## Docker Development

```bash
docker compose -f docker-compose.dev.yml up
```

## Planned MVP

One production-quality mansion, two operators, one assault rifle, one pistol, bots, Team Deathmatch, LAN multiplayer and a complete browser FPS gameplay loop.

## Documentation

- `docs/SRS.md` — requirements
- `docs/ARCHITECTURE.md` — runtime and asset architecture
- `docs/BLENDER_PIPELINE.md` — Blender production workflow
- `docs/ROADMAP.md` — production phases and exit criteria
- `docs/task-management/TASK-PLAN.md` — implementation tasks and ownership
