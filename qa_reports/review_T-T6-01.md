# Review — T-T6-01

<!-- Auto-appended by tw_update_state(qa_review=...). -->

## 2026-12-23T11:06:29.144Z — PASS — by code-reviewer

suite-result: 83/83 passed, 0 failed, exit code 0 (server-recorded from qa_suite_result; command: npm test)

Round 1, APPROVED. S1 to S14 are implemented as specs/t6-csv-table.md states; each scenario's named test exists and checks it; the diff stays inside the lane's owned files. Negative control on a copy outside the worktree: 18 of 19 single-fault variants of the source were rejected by the tests; the survivor (floating-point instead of decimal-digit number comparison) is a recommended note. Random checks: 40000 sorts agree with numeric order, 50000 quoted CSV inputs parse back to their fields, and the line of an unclosed quote is right after each. Two recommended notes and one optional note are in review_reports/review_T-T6-01.md; none is required.

## Expected-Red Diff

- manifest entries: 74
- still red: 0
- red off manifest: 0

## AC Execution Log

- S1 — npm test: test/table-cli.test.mjs — S1 — header and rows — passed, exit 0 — pass
- S2 — npm test: test/table-cli.test.mjs — S2 — quoted fields — passed, exit 0 — pass
- S3 — npm test: test/table-cli.test.mjs — S3 — a line break inside a quoted field — passed, exit 0 — pass
- S4 — npm test: test/table-cli.test.mjs — S4 — an unclosed quote is refused — passed, exit 0 — pass
- S5 — npm test: test/table-cli.test.mjs — S5 — pipes are escaped — passed, exit 0 — pass
- S6 — npm test: test/table-cli.test.mjs — S6 — Windows line ends, a final line break and a byte order mark — passed, exit 0 — pass
- S7 — npm test: test/table-cli.test.mjs — S7 — short rows are filled, long rows are refused — passed, exit 0 — pass
- S8 — npm test: test/table-cli.test.mjs — S8 — alignment — passed, exit 0 — pass
- S9 — npm test: test/table-cli.test.mjs — S9 — chosen columns — passed, exit 0 — pass
- S10 — npm test: test/table-cli.test.mjs — S10 — another delimiter — passed, exit 0 — pass
- S11 — npm test: test/table-cli.test.mjs — S11 — sorted rows — passed, exit 0 — pass
- S12 — npm test: test/table-cli.test.mjs — S12 — long cells are cut — passed, exit 0 — pass
- S13 — npm test: test/table-cli.test.mjs — S13 — standard input — passed, exit 0 — pass
- S14 — npm test: test/table-cli.test.mjs — S14 — missing and unreadable input — passed, exit 0 — pass

