SHELL := /bin/bash

.PHONY: help env install dev client server build up down restart logs clean status check docker-check blender-setup blender characters-setup

env:
	@test -f .env || cp .env.example .env

help:
	@echo "Emarat Shooter - available commands:"
	@echo "  make env          Create local .env from .env.example"
	@echo "  make install      Install client dependencies"
	@echo "  make client       Start Vite development server"
	@echo "  make server       Start FastAPI development server"
	@echo "  make build        Build client"
	@echo "  make up           Build and start Docker services"
	@echo "  make down         Stop Docker services"
	@echo "  make restart      Restart Docker services"
	@echo "  make logs         Follow Docker logs"
	@echo "  make status       Show Docker service status"
	@echo "  make check        Run foundation checks"
	@echo "  make docker-check Validate Docker Compose configuration"
	@echo "  make clean        Remove local build/cache artifacts"
	@echo "  make blender-setup Install/update Blender MCP toolchain"
	@echo "  make blender      Launch Blender with MCP bridge"
	@echo "  make characters-setup  Download the selected ready-made character pack"

install:
	npm install

client:
	npm run dev -- --host 0.0.0.0

dev: client

server:
	python3 -m uvicorn src.server.main:app --host 0.0.0.0 --port 8000 --reload

build:
	npm run build

up:
	docker compose up --build -d

down:
	docker compose down

restart:
	docker compose down
	docker compose up --build -d

logs:
	docker compose logs -f

status:
	docker compose ps

check:
	python3 -m compileall -q src/server
	npm run typecheck
	docker compose config -q

docker-check:
	docker compose config -q

clean:
	rm -rf dist .vite coverage .pytest_cache
	find . -type d -name __pycache__ -prune -exec rm -rf {} +

blender-setup:
	./scripts/blender/setup_mcp.sh

blender:
	./scripts/blender/start.sh

characters-setup:
	./scripts/blender/setup_ready_made_characters.sh
