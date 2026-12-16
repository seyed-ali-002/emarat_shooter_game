# Emarat Shooter Game

Browser-based 3D LAN FPS inspired by modern military shooters, built with Three.js and a server-authoritative FastAPI backend.

## Project Direction

The first playable vertical slice is centered on a small mansion map reconstructed from supplied photo/video references.

## Core Stack

- Client: TypeScript, Vite, Three.js, Rapier
- Server: Python 3.12, FastAPI, WebSocket
- Runtime assets: GLB/GLTF
- Deployment/development: Docker Compose
- Local automation: Makefile

## Repository Structure

```text
assets/
├── characters/       # Runtime-ready character assets
├── maps/             # Runtime-ready map assets
├── reference/        # Supplied/reference media
└── weapons/          # Runtime-ready weapon assets

docs/                 # SRS, architecture, roadmap and task management
public/               # Static browser assets
scripts/              # Project automation scripts
src/
├── client/           # Three.js browser client
├── server/           # FastAPI authoritative server
└── shared/           # Shared protocol/types/constants

tests/                # Client/server/shared test areas
```

## Requirements

- Docker + Docker Compose
- Make
- Node.js 22+ and npm 10+ for native client development
- Python 3.12+ for native server development

## Quick Start — Docker

```bash
cp .env.example .env
make up
```

Then open:

- Client: `http://localhost:5173`
- Server health: `http://localhost:8000/health`

For LAN access, use the host machine's LAN IP instead of `localhost`.

Stop services:

```bash
make down
```

Follow logs:

```bash
make logs
```

## Native Development

Install client dependencies:

```bash
make install
```

Start the client:

```bash
make client
```

Start the server in another terminal:

```bash
make server
```

Basic checks:

```bash
make check
```

## Development Docker Stack

For hot-reload development inside containers:

```bash
docker compose -f docker-compose.dev.yml up
```

## Environment

Copy `.env.example` to `.env`. Do not commit `.env` or other local secrets.

## Reference Assets

The current `assets/reference/` directory contains the supplied character and weapon references. Mansion/map references will be added as they are provided.

Do not commit third-party material unless its license or permission allows redistribution.

## Planned MVP

One mansion map, two operators, one assault rifle, one pistol, bots, Team Deathmatch, LAN multiplayer and a complete browser FPS gameplay loop.

## Documentation

- `docs/SRS.md` — software requirements specification
- `docs/ARCHITECTURE.md` — repository and runtime architecture
- `docs/ROADMAP.md` — development phases and exit criteria
- `docs/task-management/TASK-PLAN.md` — implementation tasks and ownership
