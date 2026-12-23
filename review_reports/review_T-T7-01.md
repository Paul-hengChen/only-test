# Review — T-T7-01

covers: T-T7-01, T-T7-02

## Round 1 — APPROVED — by code-reviewer

## Summary
Adds the named export `greetAll(names)` in `src/greet-all.mjs` (5 lines) and its S1 test in `test/greet-all.test.mjs` (32 lines); scope is S1 only, and `src/greet.mjs`, `src/default-name.json` and `package.json` are unchanged.

## AC Completeness
S1 — implemented — src/greet-all.mjs:4, tested by test/greet-all.test.mjs:26

## Correctness
optional — src/greet-all.mjs:4 — behaviour no scenario decides, observed in a copy outside the worktree: an empty list gives `[]`, an `undefined` element gets `greet`'s default name, and a string argument throws `TypeError: names.map is not a function`. All three follow from `map` and `greet`; nothing to change for this ticket.

## Quality
optional — test/greet-all.test.mjs:14 — the helper that copies `src/` to a temporary directory and runs a child process there is nearly the same as the one in test/greet.test.mjs:13; a third use would justify a shared helper.

## Architecture
ok

## Security
ok

## Performance
ok

## Verdict
APPROVED — S1 is implemented with `greet`, its named test failed on all six wrong implementations tried in a copy outside the worktree (copied template, `greet` called but its result discarded, first name only, reversed order, joined string, default export), and no finding blocks it.
