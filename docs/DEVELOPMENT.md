# Development Conventions

## Repository Ownership

- `src/client/` — browser gameplay, rendering and presentation.
- `src/server/` — authoritative server simulation and transport.
- `src/shared/` — client/server contracts.
- `assets/reference/` — original/reference media.
- `assets/blender/` — editable Blender production sources.
- `assets/{maps,characters,weapons}/` — validated runtime assets.
- `assets/generated/` — generated data, renders, bakes and caches.
- `scripts/blender/` — reproducible Blender/MCP tooling.
- `tools/blender-mcp/` — local MCP installation; upstream source and virtualenv are ignored.

## Blender Conventions

- Use meters and real-world scale.
- Apply transforms before runtime export unless an intentional exception is documented.
- Use explicit collections for source, collision, LOD and export objects.
- Prefix collision meshes consistently with `UCX_` where a collision naming contract requires it; otherwise keep collision collections separate and document the runtime importer contract.
- Keep first-person weapon presentation separate from world weapon meshes when their geometry differs materially.
- Use stable asset IDs that do not depend on localized object names.
- Never place gameplay damage, ammo or authoritative movement values inside Blender as the source of truth.

## Blender MCP

Setup:

```bash
./scripts/blender/setup_mcp.sh
```

Start Blender with the bridge:

```bash
./scripts/blender/start.sh
```

The bridge starts the Blender add-on on `127.0.0.1:9876`.

Codex MCP configuration is maintained in the local Codex configuration and points to the project's isolated Python 3.12 environment.

## Environment

Copy `.env.example` to `.env`. `.env` is ignored and must never contain committed secrets.

## Commands

| Command | Purpose |
|---|---|
| `make install` | Install client dependencies |
| `make client` | Run Vite development server |
| `make server` | Run FastAPI development server |
| `make build` | Build browser client |
| `make check` | Foundation checks |
| `make up` | Start production-like containers |
| `make down` | Stop containers |
| `make logs` | Follow container logs |
| `make status` | Show container status |
| `make clean` | Remove generated client build/cache files |
| `./scripts/blender/setup_mcp.sh` | Install/update Blender MCP toolchain |
| `./scripts/blender/start.sh` | Launch Blender with MCP bridge |

## Asset Workflow

```text
Reference → Blender Blockout → Gameplay Review → Production Model
→ UV/PBR → Bake → Collision/LOD → GLB Export → Three.js Validation
```

Do not skip the gameplay review gate for the mansion blockout.

## Git Conventions

Keep commits focused and include task IDs when useful:

```text
feat(EM-02): bootstrap three.js client
feat(EM-26): add blender mcp toolchain
feat(EM-21): add mansion runtime asset
fix(EM-05): correct grounded movement
```

Do not commit `.env`, dependency caches, Blender MCP virtualenv/upstream checkout, build output or `.blend1` recovery files.
