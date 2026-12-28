# Tests — t9-difference (T-T9-01)

Author: qa-engineer. Ticket: `docs/tickets/T9.md` (S1–S5). Spec: `specs/t9-difference.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/difference.test.mjs` | `S1 — the rest of the list is subtracted from the first number` |
| S2 | `test/difference.test.mjs` | `S2 — a single number is returned as it is` |
| S3 | `test/difference.test.mjs` | `S3 — an empty list gives zero` |
| S4 | `test/difference.test.mjs` | `S4 — a non-number among several elements is refused by subtract` |
| S5 | `test/difference.test.mjs` | `S5 — a sole non-number element is refused by subtract` |

No `## Added during build` scenarios. No `command` or device-or-person scenarios.

Test-file placement: no existing test covers `difference`; the new file was pre-authorized by the dispatch brief (Constitution §2 *Conditional test writing*, branch a).

Ticket file not edited: its `Verification:` lines already name these exact tests.

## Open Interface Details

- **Second example in S1**: besides the scenario's `[10, 3, 2]` → 5, the S1 test asserts `[3, 10, 2]` → -9. The ticket's Context decides this value (`subtract(subtract(a, b), c)`, the first element minus each later element in order). Without it, an absolute value, or the largest number minus the rest, passes S1.
- **How S4 and S5 tell `subtract`'s TypeError from another one**: the error must be a `TypeError`, its message must be one that `subtract` gives for a bad `a` or a bad `b` (read from `subtract` at run time, so no wording is pinned), and its top stack frame must be in `src/subtract.mjs`.
- **Which parameter the message names**: not pinned. The scenarios do not say in which position an element reaches `subtract`, so either message is accepted.

## Red Reasons

- `S1 — the rest of the list is subtracted from the first number`: red, `src/difference.mjs` is not built yet and the test file fails at import (`ERR_MODULE_NOT_FOUND`).
- `S2 — a single number is returned as it is`: red, same import failure.
- `S3 — an empty list gives zero`: red, same import failure.
- `S4 — a non-number among several elements is refused by subtract`: red, same import failure.
- `S5 — a sole non-number element is refused by subtract`: red, same import failure.

The runner reports the whole file as one failing test until the module exists.

## Discrimination check

The test file was run against throwaway `src/difference.mjs` variants outside the worktree:

| variant | S1 | S2 | S3 | S4 | S5 |
|---|---|---|---|---|---|
| `subtract` fold, first element passed through `subtract(x, 0)` | pass | pass | pass | pass | pass |
| every element checked through `subtract(x, 0)`, then folded | pass | pass | pass | pass | pass |
| sole element returned without `subtract` | pass | pass | pass | pass | fail |
| `subtract` fold with no initial value | pass | pass | fail | pass | fail |
| `subtract` fold starting from 0 | fail | fail | pass | pass | pass |
| right fold | fail | pass | pass | pass | pass |
| absolute value of the fold | fail | pass | pass | pass | pass |
| largest number minus the rest | fail | pass | pass | pass | pass |
| only the first two elements | fail | pass | pass | pass | pass |
| bare `-`, no `subtract` | pass | pass | pass | fail | fail |
| own check that copies `subtract`'s message | pass | pass | pass | fail | fail |

## Run

- `npm test` at commit 926ed29 on a clean tree: exit 1, 91 tests, 90 pass, 1 fail, 0 skipped. The one failure is `test/difference.test.mjs` (the import failure above, standing for S1–S5). Every other test passes.
- `npm run build`: exit 0.
- `npm audit --audit-level=high`: could not run (`ENOLOCK`, the repository has no lockfile); `package.json` declares no dependencies.
