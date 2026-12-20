#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
BLENDER_BIN="/mnt/1CEC9AE6EC9ABA0A/Blender/blender-5.3.1-linux-x64/blender"
MCP_DIR="$PROJECT_DIR/tools/blender-mcp"
UPSTREAM_DIR="$MCP_DIR/upstream"
VENV_DIR="$MCP_DIR/.venv"
ADDON_LINK="$HOME/.config/blender/5.3/scripts/addons/blender_mcp_addon"

command -v python3.12 >/dev/null
[[ -x "$BLENDER_BIN" ]] || { echo "Blender not found: $BLENDER_BIN"; exit 1; }

if [[ ! -d "$UPSTREAM_DIR/.git" ]]; then
  git clone https://github.com/PWereh/mcp-blender.git "$UPSTREAM_DIR"
fi

git -C "$UPSTREAM_DIR" fetch --depth 1 origin main
git -C "$UPSTREAM_DIR" checkout --detach 95e831f

if [[ ! -d "$VENV_DIR" ]]; then
  python3.12 -m venv "$VENV_DIR"
fi
"$VENV_DIR/bin/pip" install -e "$UPSTREAM_DIR"

mkdir -p "$(dirname "$ADDON_LINK")"
rm -rf "$ADDON_LINK"
ln -s "$UPSTREAM_DIR/addon/blender_mcp_addon" "$ADDON_LINK"

printf 'Blender: '; "$BLENDER_BIN" --version | head -1
printf 'MCP: '; "$VENV_DIR/bin/mcp-blender" --help >/dev/null && echo ready
printf 'Addon: '; readlink -f "$ADDON_LINK"
