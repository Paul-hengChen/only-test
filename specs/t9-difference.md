# t9-difference

## Problem Statement
The project has no `difference` function. It is needed as an ES module named export in `src/difference.mjs`: the first number of a list minus each later number in order, computed with `subtract` from `src/subtract.mjs`. `difference([a, b, c])` equals `subtract(subtract(a, b), c)`. A single number is returned as it is, an empty list gives 0, and every element, a sole one included, is checked by `subtract`.

## User Stories
- As a caller of `difference`, I want the later numbers of a list subtracted from the first one, so that I do not have to write the fold inline.
- As a caller of `difference`, I want a non-number refused the same way `subtract` refuses it, wherever it sits in the list, so that bad input is never returned as a result.

## Acceptance Criteria
Ticket: docs/tickets/T9.md

Scenarios: S1, S2, S3, S4, S5 (no `## Added during build` scenarios).

- **S1** — the rest of the list is subtracted from the first number.
  proof: `node --test --test-name-pattern='S1 —' test/difference.test.mjs` runs and passes the test `S1 — the rest of the list is subtracted from the first number`.
- **S2** — a single number is returned as it is.
  proof: `node --test --test-name-pattern='S2 —' test/difference.test.mjs` runs and passes the test `S2 — a single number is returned as it is`.
- **S3** — an empty list gives zero.
  proof: `node --test --test-name-pattern='S3 —' test/difference.test.mjs` runs and passes the test `S3 — an empty list gives zero`.
- **S4** — a non-number among several elements is refused by `subtract`.
  proof: `node --test --test-name-pattern='S4 —' test/difference.test.mjs` runs and passes the test `S4 — a non-number among several elements is refused by subtract`.
- **S5** — a sole non-number element is refused by `subtract`.
  proof: `node --test --test-name-pattern='S5 —' test/difference.test.mjs` runs and passes the test `S5 — a sole non-number element is refused by subtract`.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design. No schema change.

Files (2): `src/difference.mjs` (new), `test/difference.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| N/A | — | feature introduces no user-facing strings; `difference` adds no error message of its own (the TypeError is the one `subtract` throws) |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- Any change to `subtract` (`src/subtract.mjs`, `test/subtract.test.mjs`) or any other existing file; `src/difference.mjs` only imports `subtract` from `./subtract.mjs`.
- Any dependency or `package.json` change.
- Any file outside the two listed files and this lane's bookkeeping paths.

## Dependencies / Prerequisites
T8 (`subtract`) is merged on this branch's base; `src/subtract.mjs` exists. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`.

## Cut
| id | desc | depends_on | est. files | touches |
|---|---|---|---|---|
| T9 | difference(list) subtracts the rest of a list from its first number using subtract; single number, empty list and non-number cases (S1-S5) | T8 (merged) | 2 | `src/difference.mjs`, `test/difference.test.mjs` |

## Gate Summary
- Scope Decision: single feature `t9-difference`, one cut, one ticket (T9).
- Parallel-Lane Cut: not applicable, this is already a single manifest lane (t9); the two files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The scope was decided by the integrator and is not reopened.
- Design gates: not applicable, non-design.
- Task coverage: S1 to S5 each have a qa task (T-T9-01) and an implementation task (T-T9-02).

manifest-tier: no option choice, no needs-human-ruling item
