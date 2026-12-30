# Tests — t10-double (T-T10-01)

Author: qa-engineer. Ticket: `docs/tickets/T10.md` (S1, S2). Spec: `specs/t10-double.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/double.test.mjs` | `S1 — a number is doubled` |
| S2 | `test/double.test.mjs` | `S2 — a non-number is refused` |
| S3, S4, S5, S6 | none | device-or-person |

S3 to S6 are checked by a person on the merged `main`, by the human's ruling in the ticket. No test was written for them, their commands were not run, and no agent runs or simulates them.

`NaN` and `Infinity` are not tested: the ticket does not check them. No `## Added during build` scenarios.

Test-file placement: no existing test covered `double`; new file `test/double.test.mjs` created under the dispatch brief's pre-authorized `Test-file placement` line. Style follows `test/subtract.test.mjs`.

Ticket edit: only the two `Verification:` lines of S1 and S2, which now name the tests.

## Open Interface Details

None. The ticket decides the export (named, `double`, from `src/double.mjs`), the error type and the exact message. S2 compares the whole message, because the ticket quotes it verbatim.

## Red Reasons

- `S1 — a number is doubled`: red — `src/double.mjs` not built yet; the file fails to import (`ERR_MODULE_NOT_FOUND`).
- `S2 — a non-number is refused`: red — same import failure.

## Discrimination check

The test file was run against throwaway copies outside the worktree, each with one `src/double.mjs` variant:

| variant | S1 | S2 |
|---|---|---|
| type check with the ticket's message, `n * 2` | ok | ok |
| `n * 2` without a type check | ok | not ok |
| type check with another message | ok | not ok |
| type check, `n * n` | not ok | ok |

## Run

- `npm run build`: exit 0. The dependency audit cannot run: the repo has no lockfile and no dependencies.
- `npm test` on commit cdea7d8, clean tree: 96 tests, 95 pass, 1 fail (`test/double.test.mjs`, import failure, which stands for S1 and S2). Before the change: 95 tests, 95 pass.
