# Lane protocol addendum

Repo-specific facts for lanes and the integrator. The generic lane rules are agc's `docs/lane-protocol.md`; this file only fills in what they leave to the repo.

- **Build**: `npm run build`. It produces no tracked build output.
- **Full suite**: `npm test` (runs `node --test test/*.test.mjs`). Tests live in `test/`.
- **CI trigger**: the CI workflow runs on a push to `feat/**`, `integ/**`, `docs/**` and `main`, and on pull requests to `main`.
- **CI check**: to check a sha, run `gh run list --commit <sha>`, then `gh run view <run id>`. The run must be green. Record its run id.
- **Shared generated artifacts**: none.
- **Load-sensitive tests**: none, so the one-rerun flake rule never applies. Any red CI run counts as a failure.
- **Post-merge restart**: none.
