# Review — T-T5-01

covers: T-T5-01, T-T5-02

## Summary
Adds the named export `greet` in `src/greet.mjs`, its data file `src/default-name.json`, and `test/greet.test.mjs` with one test per scenario; scope is T5 S1 and S2 only, and every changed file is in lane t5's owned list or its own ticket file.

## AC Completeness
S1 — implemented — src/greet.mjs:9, tested at test/greet.test.mjs:24
S2 — implemented — src/greet.mjs:3-7 and src/default-name.json:1, tested at test/greet.test.mjs:28

## Correctness
optional — test/greet.test.mjs:18 — no test fails when the data file path is resolved against the working directory: a scratch-copy mutant reading `src/default-name.json` relative to the working directory passes both tests. No scenario decides this, and the implementation is not affected: it resolves against `import.meta.url`, and a scratch copy called from `/` with `Grace` in its data file returned `Hello, Grace`.

## Quality
ok

## Architecture
ok

## Security
ok

## Performance
ok

## Verdict
APPROVED — S1 and S2 are implemented, `greet` takes the default name from the data file (hard-coded and read-but-ignored `world` mutants both fail the S2 test), and no finding blocks approval.
