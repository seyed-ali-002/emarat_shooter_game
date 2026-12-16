# Development Conventions

## Repository ownership

- `src/client/` — browser-side gameplay, rendering and presentation.
- `src/server/` — authoritative server-side simulation and transport.
- `src/shared/` — contracts shared by client and server.
- `assets/reference/` — source/reference media; never treated as runtime assets.
- `assets/{characters,maps,weapons}/` — processed/runtime-ready game assets.
- `assets/generated/`, `assets/build/`, `assets/cache/` — generated data and are ignored by Git.
- `public/` — static browser resources that are intentionally served by the client.
- `scripts/` — repeatable project automation.
- `tests/` — future client/server/shared test suites.

## Environment conventions

Copy `.env.example` to `.env` for local configuration. `.env` is ignored and must never contain committed secrets.

### Server variables

| Variable | Default | Purpose |
|---|---|---|
| `HOST` | `0.0.0.0` | Server bind address |
| `PORT` | `8000` | HTTP/WebSocket server port |
| `LOG_LEVEL` | `INFO` | Server log level |
| `SERVER_TICK_RATE` | `60` | Target simulation tick rate |

### Client variables

| Variable | Default | Purpose |
|---|---|---|
| `VITE_SERVER_HOST` | `localhost` | Game server hostname/IP |
| `VITE_SERVER_PORT` | `8000` | Game server port |
| `VITE_SERVER_PROTOCOL` | `ws` | WebSocket protocol |

Vite exposes only variables prefixed with `VITE_` to browser code. Never put secrets in `VITE_*` variables.

## Package conventions

### Client

TypeScript uses strict mode and ES modules. Browser dependencies belong in `dependencies`; build/type tooling belongs in `devDependencies`.

### Server

Python targets 3.12. Runtime dependencies are declared in `pyproject.toml` and mirrored in `requirements.txt` for simple container installation.

## Commands

| Command | Purpose |
|---|---|
| `make install` | Install client dependencies |
| `make client` | Run Vite development server |
| `make server` | Run FastAPI development server |
| `make build` | Build browser client |
| `make check` | Run foundation checks |
| `make up` | Build/start production-like containers |
| `make down` | Stop containers |
| `make logs` | Follow container logs |
| `make status` | Show container status |
| `make clean` | Remove local generated build/cache files |

## Docker conventions

- `Dockerfile.client` builds the browser bundle and serves it with nginx.
- `Dockerfile.server` runs the FastAPI server.
- `docker-compose.yml` is the production-like local stack.
- `docker-compose.dev.yml` is the hot-reload development stack.
- LAN access is provided by binding the published ports to the host interfaces.

## Git conventions

Keep commits focused and use the task ID when useful, for example:

```text
feat(EM-02): bootstrap three.js client
fix(EM-05): correct grounded movement
chore(EM-01): update foundation conventions
```

Do not commit `.env`, dependency caches, build output, generated assets or local IDE state.
