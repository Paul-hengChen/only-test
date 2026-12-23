# t5-greet

## Problem Statement
The project has no `greet` function. T5 adds `greet(name)` as an ES module named export in `src/greet.mjs`. Without a name it uses the default name held in the data file `src/default-name.json`, which this ticket creates with the content `{"name":"world"}`.

## User Stories
- As a caller of `greet`, I want to pass a name and get a greeting for it.
- As a caller of `greet`, I want a call without a name to greet the default name from the data file, so that the default is kept as data and not in the code.

## Acceptance Criteria
Ticket: docs/tickets/T5.md

Scenarios: S1, S2 (no `## Added during build` scenarios). The ticket file is the contract.

S2's verification command also passes when `greet` hard-codes `world`. The qa work (T-T5-01) must therefore also show that the default name really comes from `src/default-name.json`, as S2's Then line requires. How to test that is qa-engineer's choice, within the files listed below.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. No architect hop. Non-design (no `design/<feature>.md`). No schema change.

Files (3): `src/greet.mjs` (new), `src/default-name.json` (new), `test/greet.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| greeting | `Hello, <name>` | ticket T5, S1 (`Hello, Ada`) and S2 (`Hello, world`) |
| default name | `world` | ticket T5, S2 and Context |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- `greetAll` (T7).
- Any dependency or `package.json` change.
- Any other existing file. Only the three files listed above and this lane's bookkeeping paths are written.

## Dependencies / Prerequisites
- T5 depends on no ticket. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`.
- `src/default-name.json` was outside the ticket's allowed paths. Ruled 2026-12-23 (agent ruling, Decisions table of `specs/fanout-s17-drill.md`): T5 may create it; S1 and S2 are unchanged.

## Cut
| id | desc | depends_on | est. files | touches |
|---|---|---|---|---|
| T5 | greet(name) greets the given name, or the default name read from the data file (S1, S2) | — | 3 | `src/greet.mjs`, `src/default-name.json`, `test/greet.test.mjs` |

## Gate Summary
- Scope Decision: single feature `t5-greet`, one cut, one ticket (T5).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t5); the three files are written serially by the chain.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none. The one open question is ruled and is not reopened.
- Design gates: not applicable, non-design.
- Task coverage: S1 and S2 each have a qa task (T-T5-01) and an implementation task (T-T5-02).
