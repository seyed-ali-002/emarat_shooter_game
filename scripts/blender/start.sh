#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
BLENDER_BIN="/mnt/1CEC9AE6EC9ABA0A/Blender/blender-5.3.1-linux-x64/blender"
exec "$BLENDER_BIN" --python "$PROJECT_DIR/tools/blender-mcp/start_blender_mcp.py" "$@"
