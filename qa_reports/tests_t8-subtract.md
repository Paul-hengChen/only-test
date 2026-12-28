# Tests — t8-subtract (T-T8-01)

Author: qa-engineer. Ticket: `docs/tickets/T8.md` (S1–S4). Spec: `specs/t8-subtract.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/subtract.test.mjs` | `S1 — two numbers are subtracted` |
| S2 | `test/subtract.test.mjs` | `S2 — a non-number first argument is refused` |
| S3 | `test/subtract.test.mjs` | `S3 — a non-number second argument is refused` |
| S4 | `test/subtract.test.mjs` | `S4 — the first argument is checked first` |

No `## Added during build` scenarios. No `command` or device-or-person scenarios.

Test-file placement: no existing test covers `subtract`; the new file was pre-authorized by the dispatch brief (Constitution §2 *Conditional test writing*, branch a).

Ticket file not edited: its `Verification:` lines already name these exact tests.

## Open Interface Details

- **Message wording**: not pinned by the tests. S2–S4 require only that the message names the bad parameter and not the other one. A name counts when it is quoted or backticked, or follows the word "parameter" or "argument"; a bare `a` does not count, because the article in "must be a number" would satisfy it. The exact strings in the spec's Copy / Strings table satisfy this. The tests do not check those strings verbatim, so the judge compares them by reading.

## Red Reasons

- `S1 — two numbers are subtracted`: red, `src/subtract.mjs` is not built yet and the test file fails at import (`ERR_MODULE_NOT_FOUND`).
- `S2 — a non-number first argument is refused`: red, same import failure.
- `S3 — a non-number second argument is refused`: red, same import failure.
- `S4 — the first argument is checked first`: red, same import failure.

The runner reports the whole file as one failing test until the module exists.

## Discrimination check

The test file was run against throwaway `src/subtract.mjs` variants outside the worktree:

| variant | S1 | S2 | S3 | S4 |
|---|---|---|---|---|
| checks `a` then `b`, spec messages, `a - b` | pass | pass | pass | pass |
| bare `a - b`, strings coerced | pass | fail | fail | fail |
| checks `b` before `a` | pass | pass | pass | fail |
| checks only `a` | pass | pass | fail | pass |
| one combined check naming both parameters | pass | fail | fail | fail |
| returns `b - a` | fail | pass | pass | pass |

## Run

- `npm test` at commit 42a0c15 on a clean tree: 87 tests, 86 pass, 1 fail, 0 skipped. The one failure is `test/subtract.test.mjs` (the import failure above, standing for S1–S4). Every other test passes.
- `npm run build`: exit 0.
- `npm audit --audit-level=high`: could not run (`ENOLOCK`, the repository has no lockfile); `package.json` declares no dependencies.
