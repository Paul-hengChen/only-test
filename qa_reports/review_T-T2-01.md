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
## 2026-11-29T15:15:09.176Z — PASS — by code-reviewer

suite-result: 5/5 passed (server-recorded from qa_suite_result; command: npm test)

APPROVED. S1 and S2 are implemented (src/sum.mjs:10, a left fold with add and initial 0). S1's test is discriminating: negative controls (a + fold, and a copy of add's message thrown from sum) fail S1. S2 is a strict equality check, and a no-initial reduce fails it. Scope is clean: sr-engineer's commit touched only src/sum.mjs, and add.mjs and package.json are untouched. No absolute paths. Build exit 0; npm test 5/5; audit ENOLOCK (zero deps, no HIGH/CRITICAL). sum.mjs coverage is 100%. Recommended (non-blocking): add a second value check to S1 (e.g. sum([5,-2])===3) to reject a hard-coded return.

