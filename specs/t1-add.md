# t1-add

## Problem Statement
The project has no `add` function. Wave 1 of the conductor test run needs `add(a, b)` as an ES module named export in `src/add.mjs`, returning the sum of two numbers and refusing non-number arguments with a `TypeError` that names the bad argument. Wave 2 (T2, `sum`) depends on it.

## User Stories
- As a caller of `add`, I want `add(a, b)` to return the sum of two numbers, so that I can add values without writing the arithmetic myself.
- As a caller of `add`, I want a clear `TypeError` naming the bad argument when I pass a non-number, so that I can find my mistake quickly.

## Acceptance Criteria
Ticket: docs/tickets/T1.md

Scenarios: S1, S2 (no `## Added during build` scenarios).

- **S1** — two numbers are added (`add(2, 3)` returns 5).
  proof: `node --test test/add.test.mjs` passes the S1 test.
- **S2** — a non-number is refused (`add("2", 3)` throws a `TypeError` whose message names the bad argument).
  proof: `node --test test/add.test.mjs` passes the S2 test.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design (no `design/<feature>.md`). No schema change.

Files (2): `src/add.mjs` (new), `test/add.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| add.typeerror | A TypeError message that names the bad argument (for example the parameter name `a` or `b`); exact wording is an interface detail left to qa-engineer and sr-engineer | authored-here — docs/tickets/T1.md S2 requires only that the message names the bad argument |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- `sum` (T2).
- Any dependency or `package.json` change.
- Any file outside the two listed files and this lane's bookkeeping paths.

## Dependencies / Prerequisites
None. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`. Wave 2 (T2) depends on this feature.

## Cut
| id | desc | depends_on | est. files | touches | design-link |
|---|---|---|---|---|---|
| T1 | add(a, b) returns the sum of two numbers; throws TypeError naming the bad argument for a non-number (S1, S2) | — | 2 | `src/add.mjs`, `test/add.test.mjs` | — |

## Gate Summary
- Scope Decision: single feature `t1-add`, one cut, one ticket (T1).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t1); the two files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The scope was decided by the integrator and is not reopened.
- Design gates: not applicable, non-design.
- Task coverage: S1 and S2 each have a qa task (T-T1-01) and an implementation task (T-T1-02).

manifest-tier: no option choice, no needs-human-ruling item
