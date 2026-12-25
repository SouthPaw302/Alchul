#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$root/web"
npm ci --no-audit --no-fund
npm run test
npm run lint
npm run build
bash "$root/godot/tools/build_web.sh"
mkdir -p "$root/web/dist/world"
cp -a "$root/godot/build/web/." "$root/web/dist/world/"
for f in index.html index.js index.pck index.wasm; do test -s "$root/web/dist/world/$f"; done
echo "ALCHUL_PORTAL_AND_WORLD_BUILD_PASS"
