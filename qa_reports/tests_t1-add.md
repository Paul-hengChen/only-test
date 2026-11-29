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
- **TypeError message** (revised review round 1, code-reviewer F1): the spec leaves wording open. The S2 test asserts `err instanceof TypeError`, then `assert.match(err.message, /\b(?:parameter|argument)\s+[`'"]?a\b/)` and `assert.doesNotMatch(err.message, /\b(?:parameter|argument)\s+[`'"]?b\b/)`. Pinned: the message names the offending parameter as the word `parameter` or `argument` followed by the token `a` (bare, quoted or backticked), and does not name `b` that way. Not pinned: the rest of the wording. The round-0 `/\ba\b/` was dropped because the English article in "must be a number" satisfied it.
- **Security smoke / boundary inputs**: not added. The ticket's allowed paths and the brief limit the file to one test per scenario; extra boundary cases (null, NaN, oversized) would decide behaviour the ticket does not specify (e.g. whether `NaN` is a number).

## Red Reasons

- `S1 — two numbers are added`: red — `src/add.mjs` not built yet; the file fails to import (`ERR_MODULE_NOT_FOUND`).
- `S2 — a non-number is refused`: red — same import failure.

## Run

`npm test` (`node --test test/*.test.mjs`): 2 subtests, 1 pass (smoke), 1 fail (`test/add.test.mjs`, import failure). Headless, no human interaction — CI-runnable.

## Review Round 1 — S2 tightening (mutation proof)

Finding F1 (code-reviewer, round 1): the S2 assertion `/\ba\b/` passed on wrong messages. Fixed in `test/add.test.mjs` (assertion above); test titles unchanged; `src/add.mjs` not touched.

Mutation proof: the tightened test file was run (`node --test test/add.test.mjs`) against scratch copies outside the worktree, one `src/add.mjs` variant each:

| variant | TypeError message for `add("2", 3)` | S2 result |
|---|---|---|
| current `src/add.mjs` (unmodified copy) | (committed implementation) | ok, pass |
| wrong argument | ``add: parameter `b` must be a number`` | not ok — "message must name the bad parameter `a`" |
| no argument | `expected a number` | not ok — "message must name the bad parameter `a`" |
| both named | ``add: parameter `a` or parameter `b` must be a number`` | not ok — "message must not blame parameter `b`" |

S1 stayed ok in every variant. No implementation change is expected: the current implementation already passes the tightened S2, so it is green rather than red. The expected-red manifest is unchanged (its entries are historical round-0 reds, both now green).
