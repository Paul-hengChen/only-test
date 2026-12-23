# Tests — t5-greet (T-T5-01)

Author: qa-engineer. Ticket: `docs/tickets/T5.md` (S1, S2). Spec: `specs/t5-greet.md`.

## Scenario → Test Map

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/greet.test.mjs` | `S1 — greets the given name` |
| S2 | `test/greet.test.mjs` | `S2 — the default name comes from the data file` |

S2 also keeps its `command` verification line in the ticket; the judge runs that command as well. No `## Added during build` scenarios.

Test-file placement: no existing test covered `greet`; `test/greet.test.mjs` is new, created under the dispatch brief's pre-authorized `Test-file placement` line.

## Open Interface Details

- **Export shape**: named export `greet` from `src/greet.mjs` (decided by the spec, not open).
- **How S2 shows that the name comes from the file**: the test checks the tracked content (`world`) and `greet()` in place, then copies `src/` to a system temp directory, writes the name `Grace` into the copy's `default-name.json`, and calls the copy's `greet()` in a child Node process. The tracked file is never written, and the temp directory is removed after the test.
- **When and how the file is read**: not pinned. The child process starts with the changed file in place, so a read at import and a read per call both pass, through any API.
- **Path resolution**: the child process runs with the copy as its working directory, so a path relative to the working directory would pass too. The ticket does not mention it, so the test does not reject it.
- **Other inputs** (empty string, `null`, a missing or malformed data file): no tests; the ticket decides no behaviour for them.

## Red Reasons

- `S1 — greets the given name`: red — `src/greet.mjs` not built yet; the file fails to import (`ERR_MODULE_NOT_FOUND`).
- `S2 — the default name comes from the data file`: red — same import failure; `src/default-name.json` does not exist yet either.

## Run

`npm test` (`node --test test/*.test.mjs`): 10 top-level subtests, 9 pass, 1 fail (`test/greet.test.mjs`, import failure). Before the change: 9 of 9 pass. Headless, no human interaction.

## Discrimination check

The test file was run against throwaway copies outside the worktree, each with one `src/greet.mjs` variant:

| variant | S1 | S2 |
|---|---|---|
| JSON import with an import attribute | ok | ok |
| `readFileSync` at import | ok | ok |
| `readFileSync` per call | ok | ok |
| `createRequire` | ok | ok |
| hard-coded `world`, data file present | ok | not ok |
| data file read but its value ignored, `world` hard-coded | ok | not ok |
| argument ignored, always the default name | not ok | ok |
| falls back to `world`, data file missing | ok | not ok |
