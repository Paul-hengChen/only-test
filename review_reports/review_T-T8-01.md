# Review — T-T8-01

covers: T-T8-01, T-T8-02

## Summary
Adds the named export `subtract(a, b)` in `src/subtract.mjs` (9 lines) and its four scenario tests in `test/subtract.test.mjs` (31 lines); the other changed files are this lane's own spec, state and test-author evidence, and the lane containment check against base a1d7e32 reports 0 files out of bounds.

## AC Completeness
S1 — implemented — src/subtract.mjs:8; test/subtract.test.mjs:17
S2 — implemented — src/subtract.mjs:2-4; test/subtract.test.mjs:21
S3 — implemented — src/subtract.mjs:5-7; test/subtract.test.mjs:25
S4 — implemented — src/subtract.mjs:2-7 (`a` is checked before `b`); test/subtract.test.mjs:29

## Correctness
recommended — test/subtract.test.mjs:18 — S1's single example has a positive result, so an implementation returning `Math.abs(a - b)` passes all four tests (confirmed on a scratch copy); the shipped code is right (`subtract(3, 5)` returns -2), and a negative-result example would pin the sign.
optional — src/subtract.mjs:2 — `NaN` passes the `typeof` check and gives `NaN`, the same as `add`; the ticket does not decide this case.

## Quality
ok

## Architecture
ok

## Security
ok

## Performance
ok

## Verdict
APPROVED — S1 to S4 are implemented, each named test fails on a wrong implementation of its scenario, both error messages match the spec text exactly, and no finding blocks approval.
