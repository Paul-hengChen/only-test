# Tests — t4-product (T-T4-01)

Author: qa-engineer. Ticket: `docs/tickets/T4.md` (S1, S2). Spec: `specs/t4-product.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/product.test.mjs` | `S1 — a list is multiplied` |
| S2 | `test/product.test.mjs` | `S2 — an empty list multiplies to one` |

No `## Added during build` scenarios. No `command` or `device-or-person` scenarios. The ticket's Verification lines already name these exact tests, so the ticket was not edited.

Test-file placement: no existing test covered `product`; new file `test/product.test.mjs` created under the dispatch brief's pre-authorized `Test-file placement` line (Constitution §2 *Conditional test writing*, pre-authorized branch). Style follows `test/sum.test.mjs` (`node:test` + `node:assert/strict`, ES modules, a contract comment above each test).

## Open Interface Details

- **Export shape**: named export `product` from `src/product.mjs` (decided by the spec, not open).
- **How S1 proves `multiply` is used** ("computed with `multiply` from `src/multiply.mjs`"): `product([1, 2, 3, 4]) === 24` alone cannot tell a `multiply` fold from a `*` fold, so the S1 test also calls `product([1, "2", 3, 4])` and requires all of:
  1. it throws a `TypeError` (a `*`/reduce fold coerces `"2"` and returns 24, no throw);
  2. `err.message` is one of the two messages `multiply` itself produces for a bad `a` or a bad `b` (taken from `multiply` at run time, so no wording is pinned by this file and either fold argument order is accepted);
  3. the top stack frame of the error is inside `src/multiply.mjs` (its file URL), so a `product` that copies `multiply`'s message into its own `typeof` check and throws from `src/product.mjs` still fails.
  Consistent with the spec's Copy table: `product` adds no error message of its own. `node:test` module mocking was not used: on Node 22 it needs `--experimental-test-module-mocks`, which `npm test` does not pass and `package.json` may not change.
- **Fold argument order / initial value**: not pinned. A left fold `multiply(acc, x)` and a right-style `multiply(x, acc)`, both with initial 1, satisfy S1 and S2.
- **Security smoke / boundary inputs**: no separate tests. The brief limits the file to exactly the two ticket scenarios; the S1 non-number probe is the boundary case the spec decides. Other inputs (null list, NaN, non-array) would decide behaviour the ticket does not specify.

## Red Reasons

- `S1 — a list is multiplied`: red — `src/product.mjs` not built yet; the file fails to import (`ERR_MODULE_NOT_FOUND`).
- `S2 — an empty list multiplies to one`: red — same import failure.

## Run

- `node --test test/product.test.mjs`: 1 top-level subtest, 0 pass, 1 fail (import failure, `ERR_MODULE_NOT_FOUND` for `src/product.mjs`).
- `npm test` (`node --test test/*.test.mjs`): 8 tests, 7 pass, 1 fail (`test/product.test.mjs`, import failure). The other tests are as before. Headless, no human interaction, so CI-runnable.

## Discrimination check

The test file was run against throwaway copies outside the worktree, each with an unmodified copy of `src/multiply.mjs` and one `src/product.mjs` variant:

| variant | S1 | S2 |
|---|---|---|
| left fold `multiply(acc, x)`, initial 1 | ok | ok |
| fold `multiply(x, acc)`, initial 1 | ok | ok |
| `reduce((a, b) => a * b, 1)` (no `multiply`) | not ok, no throw | ok |
| own `typeof` check throwing multiply's exact message, `*=` product (no `multiply`) | not ok, top frame not in `src/multiply.mjs` | ok |
| `multiply` fold, empty list returns 0 | ok | not ok |
