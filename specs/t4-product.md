# t4-product

## Problem Statement
The project has no `product` function. Wave 2 of the conductor S9 re-run needs `product(list)` as an ES module named export in `src/product.mjs`, returning the product of every number in a list by folding the list with `multiply` from `src/multiply.mjs`, and returning 1 for an empty list, following the convention of `sum` in `src/sum.mjs` (which folds with `add` starting at 0).

## User Stories
- As a caller of `product`, I want `product(list)` to return the product of every number in the list, so that I do not have to write the fold inline.
- As a caller of `product`, I want an empty list to multiply to 1, so that the result is the multiplicative identity and composes with other products.

## Acceptance Criteria
Ticket: docs/tickets/T4.md

Scenarios: S1, S2 (no `## Added during build` scenarios).

- **S1** — a list is multiplied (`product([1, 2, 3, 4])` returns 24, computed with `multiply` from `src/multiply.mjs`).
  proof: `node --test test/product.test.mjs` passes the S1 test.
- **S2** — an empty list multiplies to one (`product([])` returns 1).
  proof: `node --test test/product.test.mjs` passes the S2 test.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design (no `design/<feature>.md`). No schema change.

Files (2): `src/product.mjs` (new), `test/product.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| N/A | — | feature introduces no user-facing strings; `product` adds no error message of its own (argument validation stays in `multiply`) |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- Any change to `multiply` (`src/multiply.mjs`, `test/multiply.test.mjs`) or any other existing file; `src/product.mjs` only imports `multiply` from `./multiply.mjs`.
- Any dependency or `package.json` change.
- Any file outside the two listed files and this lane's bookkeeping paths.

## Dependencies / Prerequisites
T3 (`multiply`) is merged on this branch's base; `src/multiply.mjs` exists. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`.

## Cut
| id | desc | depends_on | est. files | touches | design-link |
|---|---|---|---|---|---|
| T4 | product(list) folds a list with multiply and returns 1 for an empty list (S1, S2) | T3 (merged) | 2 | `src/product.mjs`, `test/product.test.mjs` | — |

## Gate Summary
- Scope Decision: single feature `t4-product`, one cut, one ticket (T4).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t4); the two files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The scope was decided by the integrator and is not reopened.
- Design gates: not applicable, non-design.
- Task coverage: S1 and S2 each have a qa task (T-T4-01) and an implementation task (T-T4-02).

manifest-tier: no option choice, no needs-human-ruling item
