# Storage and research preservation policy candidate

Snapshot: December 23, 2026. An account-wide metadata audit identified 267 retained standalone desktop preview artifacts (89 Windows, 89 Linux, 89 macOS) totaling 18,259,638,874 bytes. These are build outputs, not the authoritative research source. A regular Godot pull request should not upload all three installers automatically.

## Candidate changes

- Desktop packaging is explicit `workflow_dispatch` only. The original three-platform build and Linux standalone smoke check are preserved.
- New desktop preview ZIPs use 14-day retention rather than 90 days. The tiny provenance/SHA-256 artifact keeps 90-day retention.
- Native validation, visual/scientific proofs, screenshots, Pages and web export workflows are unchanged. No historical artifact, commit, model or data was deleted.
- Before a release or an important preview expires, preserve it in the project’s private research archive with exact SHA-256, original run ID and Git commit. Confirm it can be restored before treating the GitHub copy as expendable.
- Keep versioned source, render recipes, evidence, model weights, data provenance and immutable receipts; archive generated installers selectively, retaining the latest three platform packages and meaningful milestone outputs. Do not rewrite Git history or delete referenced releases.

## Qualification

Parsed the original and modified YAML locally. Verified the entire jobs definition remains byte-equivalent as parsed except the three future installer retention fields. Verified the manual dispatch trigger, 14-day installer retention, 90-day provenance retention, and unchanged non-desktop workflows. No GitHub Actions runs were requested. A manual packaging run after approval remains the production qualification.

The private lab research archive register is maintained in the Nexus Model Vault on Drive.
