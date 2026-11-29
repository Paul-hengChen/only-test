# Judge report — T-T2-01 / T-T2-02 (t2-sum)

covers: T-T2-01, T-T2-02

## Round 1 — APPROVED — by code-reviewer

## Expected-Red Diff
Manifest: `qa_reports/expected-red_t2-sum.txt` (2 entries). Actual reds on `npm test` at HEAD 3333a22: none.
- test/sum.test.mjs | S1 — a list is summed — scenario test, now green (built in T-T2-02)
- test/sum.test.mjs | S2 — an empty list sums to zero — scenario test, now green (built in T-T2-02)
- Reds that are not on the manifest: none (no regressions; smoke, add S1 and add S2 still pass).

## AC Execution Log
- S1 — node --test test/sum.test.mjs (test "S1 — a list is summed") — ok, exit 0 — pass
- S2 — node --test test/sum.test.mjs (test "S2 — an empty list sums to zero") — ok, exit 0 — pass

Full suite: `npm test`: 5 tests, 5 pass, 0 fail, exit 0. `npm run build`: exit 0. `npm audit --audit-level=high`: ENOLOCK (no lockfile, zero deps), so there is no HIGH/CRITICAL finding.
