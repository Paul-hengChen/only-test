# t3-multiply

## Problem Statement
The project has no `multiply` function. Wave 1 of the conductor S9 re-run needs `multiply(a, b)` as an ES module named export in `src/multiply.mjs`, returning the product of two numbers and refusing any non-number argument with a `TypeError` that names the offending parameter, following the convention of `add` in `src/add.mjs`.

## User Stories
- As a caller of `multiply`, I want `multiply(a, b)` to return the product of two numbers, so that I do not have to write the arithmetic inline.
- As a caller of `multiply`, I want a non-number argument refused with a `TypeError` that names the bad parameter, so that a mistake such as passing a string fails loudly instead of being coerced.

## Acceptance Criteria
Ticket: docs/tickets/T3.md

Scenarios: S1, S2 (no `## Added during build` scenarios).

- **S1** — two numbers are multiplied (`multiply(3, 4)` returns 12).
  proof: `node --test test/multiply.test.mjs` passes the S1 test.
- **S2** — a non-number is refused (`multiply("3", 4)` throws a `TypeError` whose message names the bad argument).
  proof: `node --test test/multiply.test.mjs` passes the S2 test.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design (no `design/<feature>.md`). No schema change.

Files (2): `src/multiply.mjs` (new), `test/multiply.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| multiply.typeerror | requirement: the `TypeError` message names the offending parameter (`a` checked before `b`), in the form of `src/add.mjs`, i.e. `multiply: parameter \`a\` must be a number` / `multiply: parameter \`b\` must be a number` | authored-here — the ticket leaves the wording open; this follows the `add` convention, and tests assert only that the message names the parameter |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- `product` (T4) and any list handling.
- Any change to `add` (`src/add.mjs`, `test/add.test.mjs`) or any other existing file.
- Any dependency or `package.json` change.
- Any file outside the two listed files and this lane's bookkeeping paths.

## Dependencies / Prerequisites
None blocking. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`.

## Cut
| id | desc | depends_on | est. files | touches | design-link |
|---|---|---|---|---|---|
| T3 | multiply(a, b) returns the product of two numbers; a non-number argument throws a TypeError naming the bad parameter (S1, S2) | — | 2 | `src/multiply.mjs`, `test/multiply.test.mjs` | — |

## Gate Summary
- Scope Decision: single feature `t3-multiply`, one cut, one ticket (T3).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t3); the two files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The scope was decided by the integrator and is not reopened; the error-message wording follows `add`.
- Design gates: not applicable, non-design.
- Task coverage: S1 and S2 each have a qa task (T-T3-01) and an implementation task (T-T3-02).

manifest-tier: no option choice, no needs-human-ruling item
