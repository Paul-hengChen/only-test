# Tests — t3-multiply (T-T3-01)

Author: qa-engineer. Ticket: `docs/tickets/T3.md` (S1, S2). Spec: `specs/t3-multiply.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/multiply.test.mjs` | `S1 — two numbers are multiplied` |
| S2 | `test/multiply.test.mjs` | `S2 — a non-number is refused` |

No `## Added during build` scenarios. No `command` or `device-or-person` scenarios.

Test-file placement: no existing test covered `multiply`; new file `test/multiply.test.mjs` created under the dispatch brief's pre-authorized `Test-file placement` line (Constitution §2 *Conditional test writing*, pre-authorized branch). Style follows `test/add.test.mjs` (`node:test` + `node:assert/strict`, ES modules, a short contract comment above each test, each block ≤7 lines).

Ticket file not edited: its `Verification:` lines already name these exact tests, and the dispatch brief forbids editing it.

## Open Interface Details

- **Export shape**: named export `multiply` from `src/multiply.mjs` (decided by the spec, not open).
- **Message wording**: not pinned. S2 asserts only that the message names parameter `a` (the token after "parameter"/"argument", optionally quoted or backticked) and does not name `b` — the same matcher as `test/add.test.mjs`. A bare `/\ba\b/` is rejected because the article in "must be a number" would satisfy it. The spec's suggested wording (``multiply: parameter `a` must be a number``) satisfies it.
- **Security smoke / boundary inputs**: no separate tests. The brief and the ticket's allowed paths limit the file to one test per scenario; S2 is itself the coercion boundary (`"3" * 4` is 12 in JS, so only a type check makes S2 pass). Other inputs (NaN, null, Infinity) would decide behaviour the ticket does not specify.

## Red Reasons

- `S1 — two numbers are multiplied`: red — `src/multiply.mjs` not built yet; the file fails to import (`ERR_MODULE_NOT_FOUND`).
- `S2 — a non-number is refused`: red — same import failure.

## Run

`npm test` (`node --test test/*.test.mjs`): 6 top-level subtests, 5 pass (add S1, add S2, smoke, sum S1, sum S2), 1 fail (`test/multiply.test.mjs`, import failure). The other tests are as before (5/5 pass at baseline). Headless, no human interaction — CI-runnable.

## Discrimination check

The test file was run (`node --test test/multiply.test.mjs`) against scratch copies outside the worktree, each with one throwaway `src/multiply.mjs` variant:

| variant | S1 | S2 |
|---|---|---|
| `typeof` checks on `a` then `b`, add-style messages, `a * b` | ok | ok |
| bare `a * b` (coerces `"3"`) | ok | not ok — no throw |
| one combined check whose message names both `a` and `b` | ok | not ok — blames `b` |
