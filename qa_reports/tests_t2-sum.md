# Tests — t2-sum (T-T2-01)

Author: qa-engineer. Ticket: `docs/tickets/T2.md` (S1, S2). Spec: `specs/t2-sum.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/sum.test.mjs` | `S1 — a list is summed` |
| S2 | `test/sum.test.mjs` | `S2 — an empty list sums to zero` |

No `## Added during build` scenarios. No `command` or `device-or-person` scenarios.

Test-file placement: no existing test covered `sum`; new file `test/sum.test.mjs` created under the dispatch brief's pre-authorized `Test-file placement` line (Constitution §2 *Conditional test writing*, pre-authorized branch). Style follows `test/add.test.mjs` (`node:test` + `node:assert/strict`, ES modules, a contract comment above each test).

## Open Interface Details

- **Export shape**: named export `sum` from `src/sum.mjs` (decided by the spec, not open).
- **How S1 proves `add` is used** ("computed with `add` from `src/add.mjs`"): `sum([1, 2, 3, 4]) === 10` alone cannot tell an `add` fold from a `+` fold, so the S1 test also calls `sum([1, "2", 3, 4])` and requires all of:
  1. it throws a `TypeError` (a `+`/reduce fold coerces and returns `"1234"`-style strings, no throw);
  2. `err.message` is one of the two messages `add` itself produces for a bad `a` or a bad `b` (taken from `add` at run time, so no wording is pinned by this file and either fold argument order is accepted);
  3. the top stack frame of the error is inside `src/add.mjs` (its file URL), so a `sum` that copies `add`'s message into its own `typeof` check and throws from `src/sum.mjs` still fails.
  This is consistent with the spec's Copy table: "`sum` raises no error of its own (any `TypeError` for a bad element comes from `add`)". `node:test` module mocking (`mock.module`) was not used: on Node 22 it needs `--experimental-test-module-mocks`, which `npm test` does not pass and `package.json` may not change.
- **Fold argument order / initial value**: not pinned. Left fold with initial 0, left fold without initial value, and right fold `add(x, acc)` all satisfy S1 (the error comes from `add` either way).
- **Security smoke / boundary inputs**: no separate tests. The brief and the ticket's allowed paths limit the file to one test per scenario; the S1 non-number probe is itself the boundary case the spec decides. Other inputs (null list, NaN, non-array) would decide behaviour the ticket does not specify.

## Red Reasons

- `S1 — a list is summed`: red — `src/sum.mjs` not built yet; the file fails to import (`ERR_MODULE_NOT_FOUND`).
- `S2 — an empty list sums to zero`: red — same import failure.

## Run

`npm test` (`node --test test/*.test.mjs`): 4 top-level subtests, 3 pass (smoke, add S1, add S2), 1 fail (`test/sum.test.mjs`, import failure). The other tests are as before. Headless, no human interaction — CI-runnable.

## Discrimination check (S1)

The test file was run (`node --test test/sum.test.mjs`) against scratch copies outside the worktree, each with an unmodified copy of `src/add.mjs` and one throwaway `src/sum.mjs` variant:

| variant | S1 | S2 |
|---|---|---|
| left fold with `add`, initial 0 | ok | ok |
| right fold with `add(x, acc)`, initial 0 | ok | ok |
| `reduce((a, b) => a + b, 0)` (no `add`) | not ok — no throw | ok |
| own `typeof` check throwing add's exact message, `+=` total (no `add`) | not ok — top frame not in `src/add.mjs` | ok |
