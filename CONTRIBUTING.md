# Contributing

## Branches

Use a short-lived feature branch per task. Keep commits focused on one task or one coherent change.

## Local development

- `make install` — install client dependencies
- `make client` — start Vite on port 5173
- `make server` — start FastAPI on port 8000
- `make check` — run basic type/server checks
- `make up` — build and run the production-like Docker stack
- `make down` — stop Docker services

## Assets

- `assets/reference/` contains source/reference material.
- `assets/characters/`, `assets/maps/`, `assets/weapons/` contain runtime-ready content as it is produced.
- Generated/cache files belong in ignored directories.

Do not add third-party assets unless their license or permission allows redistribution.
