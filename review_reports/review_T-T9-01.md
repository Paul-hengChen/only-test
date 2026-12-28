# Review — T-T9-01

covers: T-T9-01, T-T9-02

## Summary
Adds the named export `difference(list)` in `src/difference.mjs` (9 lines) and its five scenario tests in `test/difference.test.mjs` (55 lines); the other changed files are this lane's own spec, state and test-author evidence, and the lane containment check against base 2361430 reports 0 files out of bounds.

## AC Completeness
S1 — implemented — src/difference.mjs:8; test/difference.test.mjs:36
S2 — implemented — src/difference.mjs:7-8; test/difference.test.mjs:41
S3 — implemented — src/difference.mjs:4-6; test/difference.test.mjs:45
S4 — implemented — src/difference.mjs:8; test/difference.test.mjs:49
S5 — implemented — src/difference.mjs:8 (`subtract(first, 0)`); test/difference.test.mjs:53

## Correctness
recommended — test/difference.test.mjs:53 — no test holds the explicit empty-list return in place: replacing it with a destructuring default (`[first = 0, ...rest]`) passes all five tests but returns 0 for `[undefined]` (confirmed on a scratch copy), against the ticket's "a sole element included"; the shipped code is right (`difference([undefined])` throws the TypeError of `subtract`), and an `[undefined]` example would pin it.
optional — test/difference.test.mjs:36 — every multi-element example has three elements, and the bad one is always the second, so a function that ignores the fourth element onward, or uses a bare `-` from the third element onward, passes all five tests (confirmed on a scratch copy); the shipped code handles both cases.

## Quality
ok

## Architecture
ok

## Security
ok

## Performance
ok

## Verdict
APPROVED — S1 to S5 are implemented with `subtract` unchanged, each named test exists and fails on a wrong result for its scenario, and no finding blocks approval.
