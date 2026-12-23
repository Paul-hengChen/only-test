# Review — T-T6-01

covers: T-T6-01, T-T6-02, T-T6-03, T-T6-04, T-T6-05, T-T6-06

## Summary
Adds a CSV parser, a Markdown table renderer and the command `node src/table-cli.mjs <file> [options]` that joins them, with three test files (S1 to S14); the range `5a99c8c...HEAD` changes only paths the lane owns.

## AC Completeness
S1 — implemented — src/table.mjs:119; test/table-cli.test.mjs:66
S2 — implemented — src/csv.mjs:3; test/table-cli.test.mjs:80
S3 — implemented — src/table.mjs:96; test/table-cli.test.mjs:89
S4 — implemented — src/csv.mjs:8; test/table-cli.test.mjs:95
S5 — implemented — src/table.mjs:95; test/table-cli.test.mjs:103
S6 — implemented — src/csv.mjs:22, src/csv.mjs:30, src/csv.mjs:75; test/table-cli.test.mjs:107
S7 — implemented — src/table.mjs:24; test/table-cli.test.mjs:125
S8 — implemented — src/table.mjs:8, src/table.mjs:120; test/table-cli.test.mjs:139
S9 — implemented — src/table.mjs:16, src/table.mjs:106; test/table-cli.test.mjs:160
S10 — implemented — src/table-cli.mjs:49; test/table-cli.test.mjs:180
S11 — implemented — src/table.mjs:72; test/table-cli.test.mjs:225
S12 — implemented — src/table.mjs:82; test/table-cli.test.mjs:247
S13 — implemented — src/table-cli.mjs:82; test/table-cli.test.mjs:268
S14 — implemented — src/table-cli.mjs:17, src/table-cli.mjs:85; test/table-cli.test.mjs:295

## Correctness
recommended — test/table.test.mjs:162 — no test pins the recorded decision that numbers are compared by their decimal digits: replacing `compareDecimals` with a floating-point subtraction leaves every test green. A case with `9007199254740993` before `9007199254740992` would pin it. The built code sorts that pair correctly.
recommended — src/table-cli.mjs:97 — when the reader closes standard output early (a large table piped to `head`), the command ends with an unhandled EPIPE trace and exit 1. The lines already read are correct, and neither the ticket nor the spec decides this case.
optional — src/table-cli.mjs:82 — `-` with a directory as standard input prints nothing and exits 0, because Node presents such an input as an empty stream; a directory given by path is refused with exit 2 as specified.

## Quality
ok

## Architecture
ok

## Security
ok

## Performance
ok

## Verdict
APPROVED — S1 to S14 are implemented as the spec states, their tests reject wrong behaviour, and no finding is required.
