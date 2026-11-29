# t2-sum

## Problem Statement
The project has no `sum` function. Wave 2 of the conductor test run needs `sum(list)` as an ES module named export in `src/sum.mjs`, returning the total of every number in a list by folding it with `add` from `src/add.mjs` (shipped in wave 1, T1), and returning 0 for an empty list.

## User Stories
- As a caller of `sum`, I want `sum(list)` to return the total of every element, so that I can add a list of numbers without writing the loop myself.
- As a caller of `sum`, I want an empty list to sum to 0, so that I do not have to special-case empty input.

## Acceptance Criteria
Ticket: docs/tickets/T2.md

Scenarios: S1, S2 (no `## Added during build` scenarios).

- **S1** — a list is summed (`sum([1, 2, 3, 4])` returns 10, computed with `add` from `src/add.mjs`).
  proof: `node --test test/sum.test.mjs` passes the S1 test.
- **S2** — an empty list sums to zero (`sum([])` returns 0).
  proof: `node --test test/sum.test.mjs` passes the S2 test.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design (no `design/<feature>.md`). No schema change.

Files (2): `src/sum.mjs` (new), `test/sum.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| N/A | — | feature introduces no user-facing strings; `sum` raises no error of its own (any `TypeError` for a bad element comes from `add`) |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- Any change to `add` (`src/add.mjs`, `test/add.test.mjs`): `sum` only imports it.
- Any dependency or `package.json` change.
- Any file outside the two listed files and this lane's bookkeeping paths.

## Dependencies / Prerequisites
T1 (`add`, `src/add.mjs`) is merged and present on this branch. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`.

## Cut
| id | desc | depends_on | est. files | touches | design-link |
|---|---|---|---|---|---|
| T2 | sum(list) folds the list with add from src/add.mjs; empty list returns 0 (S1, S2) | — | 2 | `src/sum.mjs`, `test/sum.test.mjs` | — |

## Gate Summary
- Scope Decision: single feature `t2-sum`, one cut, one ticket (T2).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t2); the two files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The scope was decided by the integrator and is not reopened.
- Design gates: not applicable, non-design.
- Task coverage: S1 and S2 each have a qa task (T-T2-01) and an implementation task (T-T2-02).

manifest-tier: no option choice, no needs-human-ruling item
