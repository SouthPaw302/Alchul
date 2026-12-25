# ALCHUL Nexus — N01 discovery and preservation
Date: 2026-12-21. Scope: inventory, immutable Git baseline and reproducible metadata qualification; not runtime integration.

## Baseline
- Repository: SouthPaw302/Alchul; production/default branch main.
- Commit: b2971c2156b388f6762dadbcd68ba0e57a6febc3; tree: 63ca84a2d3ac06d4d1a7c3fbf025f31c00d39335.
- Reference: SouthPaw302/NeuralMesh sandbox-brain, nexus/, commit a9530c366717a0c0223a84b961e62d3d11fe459f (N36–N45).
- Full recursive Git tree manifest: 341 entries, 319 blobs, 22 trees, 30,387,959 tracked blob bytes; 31 pre-existing branch refs. No truncation reported by GitHub.
- 15 workflow files; 58 Godot test-directory files (not a count of tests executed); 212 Godot files; 45 MEDIA files; 11 RESEARCH files; 13 WRITING files; 9 LORE files.
- No recognized ML-weight extensions (.gguf/.onnx/.safetensors/.pt/.pth/.ckpt/.tflite) in this tree; model presence outside Git is unknown. Existing 3D models and simulation models are not LLMs.
- Snapshot is a Git commit/tree reference and manifest, not an independent backup of blob bytes. Preserve all existing refs; restore in a fresh checkout from the pinned commit, never reset main.

## Inventory and reuse map
- Canon and science: AGENT_BOOT.md, CANON.md, TIMELINE.md, SPECIES.md, ALCHUL.md, CIVILIZATION.md, DEEP_EARTH.md, VISUAL_CANON.md, RESEARCH/ and LORE/. Retain evidence/inference/canon/unknown separation; deferred research/human validation stays parked.
- Creative work: WRITING/, MEDIA/ and first-party Godot assets, Chapter I Braided Reach, provisional anatomy/comparative and living-civilization scenes. Preserve creative priority and creator approval gates.
- Runtime: Godot 4 in godot/, Python deterministic validation, GDScript smoke/render and browser checks, desktop/web exports. Existing workflows under .github/workflows/; native CI specifies ubuntu-24.04 and pinned Godot 4.7.2; current exact-commit run status not verified. Pages is a separate release surface; Vercel configuration present, no live Vercel connection established.
- Authorized resources: GitHub connector read and branch creation verified; Google Drive existing Alchul project and NeuralMesh Second Brain folder listing verified. Local sandbox Python 3.12.16, nine logical CPUs exposed, Godot 4.8 installed (not pinned 4.7.2). No hosted workflow dispatched; runner capacity/credentials/live federation not qualified.
- ALCHUL_MEMORY.md not found at repository root, in recursive main tree, empty workspace, Drive exact-name search or Library title searches. Consulted AGENT_BOOT.md, CENTRALIZATION.md and README.md as fallback; do not claim the missing memory file was read.
- Direct Git transport failed TLS certificate verification; no bypass. Full checkout, blob-byte restoration, gameplay, native regression and benchmark execution remain untested.

## Nexus integration boundaries
Nexus is a development-side, opt-in companion, never a runtime dependency of Godot or a replacement for canonical Git. No submodules, runtime cross-repo fetches, external models copied, production branch modifications, or private state published. Reference N36–45 durable queue, verified experience, typed workers and host authorization interfaces; use existing models and runners only after qualification. Candidate specialist domains: canon/chronology consistency, evidence provenance, paleobiology/ecology, geological plausibility, Godot asset/render regression, narrative continuity; candidates only, not trained or registered models. Dataset candidates: public project-owned Git source, deterministic research fixtures, approved media metadata; no automatic training or promotion.

## First consolidated batch
01 discovery and preservation (this checkpoint)
02 project brain schema and persistent experience store
03 authorized tool/asset registry, reference interfaces and canonical pointers
04 GitHub/Drive/sandbox adapters and readback tests
05 existing model/runner inventory and qualification gates
06 authorized NeuralMesh federation and message contracts
07 specialist and dataset catalog, training eligibility
08 snapshot and fresh-environment restoration tests
09 deterministic project regression/benchmark harness
10 integrated qualification, measured results, and review

## Reproduce
Run `python3 nexus/n01/verify_baseline.py` against the included manifest. The verifier reconstructs Git subtree/root hashes from metadata, exercises four negative controls and emits a SHA-256 receipt. It does not authenticate blob contents or run Godot. After a valid full checkout run the existing offline validation and native smoke tests separately; compare baseline with candidate at identical engine versions. Only after qualification consider merge; no main update requested.
