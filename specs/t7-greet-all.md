# t7-greet-all

## Problem Statement
The project can greet one name (`greet` in `src/greet.mjs`, T5) but not a list of names. T7 needs `greetAll(names)` as an ES module named export in `src/greet-all.mjs`, returning one greeting for each name in the list, each made with `greet` from `src/greet.mjs`.

## User Stories
- As a caller of `greetAll`, I want `greetAll(names)` to return a greeting for each name in the list, so that I do not have to call `greet` in my own loop.

## Acceptance Criteria
Ticket: docs/tickets/T7.md

Scenarios: S1 (no `## Added during build` scenarios).

- **S1** — one greeting for each name (`greetAll(["Ada", "Grace"])` returns `["Hello, Ada", "Hello, Grace"]`, each made with `greet` from `src/greet.mjs`).
  proof: `node --test test/greet-all.test.mjs` passes the S1 test.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design (no `design/<feature>.md`). No schema change.

Files (2): `src/greet-all.mjs` (new), `test/greet-all.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| N/A | — | feature introduces no user-facing strings of its own; the greeting text comes from `greet` |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- Any change to `greet` (`src/greet.mjs`, `src/default-name.json`, `test/greet.test.mjs`) or any other existing file; `src/greet-all.mjs` only imports `greet` from `./greet.mjs`.
- Any dependency or `package.json` change.
- Any file outside the two listed files and this lane's bookkeeping paths.

## Dependencies / Prerequisites
T5 (`greet`) is merged on this branch's base; `src/greet.mjs` exists. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`.

## Cut
| id | desc | depends_on | est. files | touches |
|---|---|---|---|---|
| T7 | greetAll(names) returns one greeting for each name, made with greet (S1) | T5 (merged) | 2 | `src/greet-all.mjs`, `test/greet-all.test.mjs` |

## Gate Summary
- Scope Decision: single feature `t7-greet-all`, one cut, one ticket (T7).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t7); the two files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The scope was decided by the integrator and is not reopened.
- Design gates: not applicable, non-design.
- Task coverage: S1 has a qa task (T-T7-01) and an implementation task (T-T7-02).

manifest-tier: no option choice, no needs-human-ruling item
