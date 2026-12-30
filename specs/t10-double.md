# t10-double

## Acceptance Criteria
Ticket: docs/tickets/T10.md

Scenarios: S1, S2, S3, S4, S5, S6 (no `## Added during build` scenarios).

- S1, S2: automated tests. Each is covered by the test task T-T10-01 and the implementation task T-T10-02.
- S3, S4, S5, S6: checked by a person on the merged `main`. They have no task, are not converted to a command or an automated test, and no agent simulates them.

Path: chain qa-engineer -> sr-engineer -> code-reviewer. Non-design (no design file). No schema change.

Files (2): `src/double.mjs` (new), `test/double.test.mjs` (new).

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| double.type-error | ``double: parameter `n` must be a number`` | ticket T10, Context and S2 |

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- Any change to an existing file, `src/subtract.mjs` included; it is only the convention to follow.
- Behaviour of `double` for `NaN` and `Infinity` (the ticket does not check it).
- Any dependency or `package.json` change.

## Dependencies / Prerequisites
None. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`.

## Cut
| id | desc | depends_on | est. files | touches |
|---|---|---|---|---|
| T10 | named export `double(n)` returns `n * 2` and refuses a non-number with a TypeError (S1, S2) | — | 2 | `src/double.mjs`, `test/double.test.mjs` |

## Gate Summary
- Scope Decision: single feature `t10-double`, one cut, one ticket (T10).
- Parallel-Lane Cut: n/a, this is already a single manifest lane (t10).
- Resource Audit: no external references in the ticket or the manifest row.
- Question Batch / Ambiguity: none.
- Task coverage: S1 and S2 each have a test task (T-T10-01) and an implementation task (T-T10-02). S3 to S6 have no task, by the human's ruling in the ticket.
