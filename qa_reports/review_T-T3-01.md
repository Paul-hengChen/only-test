# Judge report — T-T3-01

covers: T-T3-01, T-T3-02

## Round 1 — APPROVED — by code-reviewer

## Expected-Red Diff
Manifest: qa_reports/expected-red_t3-multiply.txt (2 entries). Actual reds on `npm test` at HEAD: none (7/7 pass).
- test/multiply.test.mjs | S1 — two numbers are multiplied — scenario test, now green — built (T-T3-02)
- test/multiply.test.mjs | S2 — a non-number is refused — scenario test, now green — built (T-T3-02)
- Reds off the manifest: none.

## AC Execution Log
- S1 — `npm test` (test/multiply.test.mjs — S1 — two numbers are multiplied) — ok, exit 0 — pass
- S2 — `npm test` (test/multiply.test.mjs — S2 — a non-number is refused) — ok, exit 0 — pass
