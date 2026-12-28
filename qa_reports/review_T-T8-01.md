# Review — T-T8-01

<!-- Auto-appended by tw_update_state(qa_review=...). -->

## 2026-12-28T03:01:48.594Z — PASS — by code-reviewer

suite-result: 90/90 passed, 0 failed, exit code 0 (server-recorded from qa_suite_result; command: npm test)

S1-S4 implemented and each named test exists and checks its scenario. Negative controls on scratch copies: b - a fails S1; bare a - b fails S2-S4; b checked first fails S4; plain Error fails S2-S4; b guard naming a fails S3. Both error strings match the spec Copy / Strings table exactly. No comments added; lane containment 0 out of bounds. Dependency audit could not run (no lockfile; no dependencies declared). Recommended, not blocking: a negative-result example, since Math.abs(a - b) passes all four tests. Optional: NaN is accepted, as in add.

## Expected-Red Diff

- manifest entries: 4
- still red: 0
- red off manifest: 0

## AC Execution Log

- S1 — npm test: test/subtract.test.mjs — S1 — two numbers are subtracted — ok, suite exit 0 — pass
- S2 — npm test: test/subtract.test.mjs — S2 — a non-number first argument is refused — ok, suite exit 0 — pass
- S3 — npm test: test/subtract.test.mjs — S3 — a non-number second argument is refused — ok, suite exit 0 — pass
- S4 — npm test: test/subtract.test.mjs — S4 — the first argument is checked first — ok, suite exit 0 — pass

