# t8-subtract

## Problem Statement
The project has no `subtract` function. Wave 1 of the subtract-and-difference fan-out needs `subtract(a, b)` as an ES module named export in `src/subtract.mjs`, returning the difference of two numbers and following the convention of `add` in `src/add.mjs`. Wave 2 (T9, `difference`) depends on it.

## User Stories
- As a caller of `subtract`, I want `subtract(a, b)` to return the difference of two numbers, so that I can subtract values without writing the arithmetic myself.
- As a caller of `subtract`, I want a `TypeError` naming the bad parameter when I pass a non-number, so that I can find my mistake quickly.

## Acceptance Criteria
Ticket: docs/tickets/T8.md

Scenarios: S1, S2, S3, S4 (no `## Added during build` scenarios).

- **S1** — two numbers are subtracted.
  proof: `node --test test/subtract.test.mjs` passes the S1 test.
- **S2** — a non-number first argument is refused.
  proof: `node --test test/subtract.test.mjs` passes the S2 test.
- **S3** — a non-number second argument is refused.
  proof: `node --test test/subtract.test.mjs` passes the S3 test.
- **S4** — the first argument is checked first.
  proof: `node --test test/subtract.test.mjs` passes the S4 test.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design (no `design/<feature>.md`). No schema change.

Files (2): `src/subtract.mjs` (new), `test/subtract.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| subtract.typeerror.a | ``subtract: parameter `a` must be a number`` | authored-here — follows the message form in `src/add.mjs`; docs/tickets/T8.md S2 and S4 require that the message names `a` |
| subtract.typeerror.b | ``subtract: parameter `b` must be a number`` | authored-here — follows the message form in `src/add.mjs`; docs/tickets/T8.md S3 requires that the message names `b` |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- `difference` (T9).
- Any change to `src/add.mjs` or any other existing source or test file.
- Any dependency or `package.json` change.
- Any file outside the two listed files and this lane's bookkeeping paths.

## Dependencies / Prerequisites
None. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`. Wave 2 (T9) depends on this feature.

## Cut
| id | desc | depends_on | est. files | touches |
|---|---|---|---|---|
| T8 | subtract(a, b) returns the difference of two numbers; throws TypeError naming the bad parameter, `a` checked before `b` (S1, S2, S3, S4) | — | 2 | `src/subtract.mjs`, `test/subtract.test.mjs` |

## Gate Summary
- Scope Decision: single feature `t8-subtract`, one cut, one ticket (T8).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t8); the two files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The scope was decided by the integrator and is not reopened.
- Design gates: not applicable, non-design.
- Task coverage: S1 to S4 each have a qa task (T-T8-01) and an implementation task (T-T8-02).

manifest-tier: no option choice, no needs-human-ruling item
