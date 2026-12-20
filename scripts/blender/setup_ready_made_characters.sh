#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DOWNLOAD_DIR="$ROOT/tools/ready-made-characters"
RUNTIME_DIR="$ROOT/assets/characters/ready-made"
SOURCE_DIR="$ROOT/assets/blender/characters/ready-made"

rm -rf "$DOWNLOAD_DIR" "$RUNTIME_DIR" "$SOURCE_DIR"
mkdir -p "$DOWNLOAD_DIR" "$RUNTIME_DIR" "$SOURCE_DIR"

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

npx --yes itchio-downloader \
  --url 'https://akuyzer.itch.io/rigged-characters-sampler-free' \
  --downloadDirectory "$TMP_DIR"

ARCHIVE="$(find "$TMP_DIR" -maxdepth 1 -type f -name '*.zip' -print -quit)"
test -n "$ARCHIVE"
unzip -q "$ARCHIVE" -d "$DOWNLOAD_DIR"

cp "$DOWNLOAD_DIR/GLB/outdoor_man.glb" "$RUNTIME_DIR/SA-002.glb"
cp "$DOWNLOAD_DIR/GLB/rugged_man.glb" "$RUNTIME_DIR/SA-003.glb"
cp "$DOWNLOAD_DIR/GLB/police_officer.glb" "$RUNTIME_DIR/SA-004.glb"

cat > "$SOURCE_DIR/README.md" <<'EOF'
# Ready-Made Character Sources

- SA-002: outdoor man
- SA-003: rugged man
- SA-004: police officer

All three models are 2.0 m tall and use 65-bone rigs.
No face or body customization is applied.
EOF

echo "Ready-made characters installed under assets/characters/ready-made/"