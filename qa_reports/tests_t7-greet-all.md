# Tests — t7-greet-all (T-T7-01)

Author: qa-engineer. Ticket: `docs/tickets/T7.md` (S1). Spec: `specs/t7-greet-all.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/greet-all.test.mjs` | `S1 — one greeting for each name` |

No `command` or `device-or-person` scenarios, no `## Added during build` scenarios.

Test-file placement: no existing test covers `greetAll`; the new file is the one the dispatch brief pre-authorized.

The ticket's S1 line still reads `Verification: automated test`: the ticket file is outside the files this dispatch may write. The line to put there is `Verification: test test/greet-all.test.mjs — S1 — one greeting for each name`.

## Open Interface Details

- **How S1 checks "each made with `greet`"**: the returned list alone cannot tell `greet` from a copied `Hello, ` template. The test therefore also runs `greetAll` in a temporary copy of `src/` whose `greet.mjs` is replaced by one that returns marked greetings, and expects the marked list. `greet-all.mjs` must import the named export `greet` from `./greet.mjs`, as the spec says.
- **Not pinned**: an empty list, a non-array argument and non-string names. The ticket does not mention them.

## Red Reasons

- `S1 — one greeting for each name`: `src/greet-all.mjs` is not built yet; the file fails at import (`ERR_MODULE_NOT_FOUND`).

## Discrimination check

The test was run outside the repo against copies of `src/`, each with one variant of `greet-all.mjs`:

| variant | S1 |
|---|---|
| `names.map((n) => greet(n))` | pass |
| `names.map(greet)` | pass |
| copied `Hello, ` template, no `greet` | fail |
| calls `greet` but returns a copied template | fail |
| greets the first name only | fail |
| greets in reverse order | fail |

## Run

On the committed tree with no untracked files:

- `npm run build`: exit 0.
- `npm test`: 86 tests, 85 pass, 1 fail, exit 1. The failure is `test/greet-all.test.mjs` (import error above); every other test passes.
