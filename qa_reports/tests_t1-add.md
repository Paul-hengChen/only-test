# Tests — t1-add (T-T1-01)

Author: qa-engineer. Ticket: `docs/tickets/T1.md` (S1, S2). Spec: `specs/t1-add.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/add.test.mjs` | `S1 — two numbers are added` |
| S2 | `test/add.test.mjs` | `S2 — a non-number is refused` |

No `## Added during build` scenarios. No `command` or `device-or-person` scenarios.

Test-file placement: no existing test covered `add`; new file `test/add.test.mjs` created under the dispatch brief's pre-authorized `Test-file placement` line (Constitution §2 *Conditional test writing*, pre-authorized branch). Style follows `test/smoke.test.mjs` (`node:test` + `node:assert/strict`, ES modules).

## Open Interface Details

- **Export shape**: named export `add` from `src/add.mjs` (decided by the spec, not open).
- **TypeError message**: the spec leaves wording open. The S2 test asserts only `err instanceof TypeError` and that `err.message` matches `/\ba\b/` (names parameter `a`, the bad argument in `add("2", 3)`). No further wording is pinned, per the ticket. Note for the judge: `/\ba\b/` would also match the English article "a" (e.g. "expected a number"); the brief chose this minimal constraint deliberately. sr-engineer should name the parameter explicitly (e.g. `` `a` must be a number``).
- **Security smoke / boundary inputs**: not added. The ticket's allowed paths and the brief limit the file to one test per scenario; extra boundary cases (null, NaN, oversized) would decide behaviour the ticket does not specify (e.g. whether `NaN` is a number).

## Red Reasons

- `S1 — two numbers are added`: red — `src/add.mjs` not built yet; the file fails to import (`ERR_MODULE_NOT_FOUND`).
- `S2 — a non-number is refused`: red — same import failure.

## Run

`npm test` (`node --test test/*.test.mjs`): 2 subtests, 1 pass (smoke), 1 fail (`test/add.test.mjs`, import failure). Headless, no human interaction — CI-runnable.
