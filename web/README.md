# Alchul Unified Portal
One repository, one canon, two complementary runtimes. The React/Vite reader and Three.js study interface are adapted from SouthPaw302/Alchul-Gemini- main at 7c7c6641cb514be45ace23d874420b21d24180b7 (owner-authorized consolidation, 2026-12-25). Godot files, narrative, research and canonical documents are unchanged. The source histories are preserved independently in verified Git bundles, and the existing Nexus N01 baseline is retained.

## Local development
Node 24 recommended. From this directory:
```sh
npm ci
npm run test
npm run lint
npm run dev
```
The browser's study models are provisional interpretation, not interchangeable with the native Godot world, and do not approve anatomy. The Codex uses the parent repo's canonical Markdown and writes a generated index per build, never fetching another repository. Origin chat transcripts, development instructions, and Nexus records are not packaged into the browser. No Gemini SDK, API keys, external font services, or remote model required. Cortex and GodRender are separate future integrations, not claimed live.

## Full combined build
From the repository root:
```sh
bash web/scripts/build_portal.sh
```
Build downloads the pinned Godot toolchain if absent, exports the current local world, and places it at web/dist/world/index.html. Serve web/dist with the same cross-origin isolation headers as the existing project. For a real test after build, install Python Playwright and Chromium and run:
```sh
python3 web/tests/browser_smoke.py
```
The source project still runs independently: godot --path godot. The optional browser portal uses this export, not the old project. Changes to source docs require rebuilding, not manually editing generated records.
