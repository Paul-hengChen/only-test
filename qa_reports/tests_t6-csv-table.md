# Tests — t6-csv-table (T-T6-01, T-T6-02, T-T6-03)

Author: qa-engineer. Ticket: `docs/tickets/T6.md` (S1 to S14). Spec: `specs/t6-csv-table.md`.

## Scenario → Test Map

The first row of each scenario is the command test that covers the whole scenario, both halves included; the ticket's Verification line names it. The other rows pin the details the spec adds.

| scenario | test file | exact test name |
|---|---|---|
| S1 | `test/table-cli.test.mjs` | `S1 — header and rows` |
| S1 | `test/table-cli.test.mjs` | `S1 — a header alone prints two lines and an empty file prints nothing` |
| S1 | `test/table.test.mjs` | `S1 — header, separator and rows` |
| S1 | `test/table.test.mjs` | `S1 — a header without rows gives two lines, no rows give no output` |
| S1 | `test/table.test.mjs` | `S1 — the input rows are not changed` |
| S2 | `test/table-cli.test.mjs` | `S2 — quoted fields` |
| S2 | `test/csv.test.mjs` | `S2 — quoted fields keep delimiters and unescape doubled quotes` |
| S2 | `test/csv.test.mjs` | `S2 — an empty quoted field is an empty field` |
| S2 | `test/csv.test.mjs` | `S2 — text after a closing quote is appended as written` |
| S2 | `test/csv.test.mjs` | `S2 — a quote inside an unquoted field is ordinary text` |
| S3 | `test/table-cli.test.mjs` | `S3 — a line break inside a quoted field` |
| S3 | `test/table.test.mjs` | `S3 — every kind of line break in a cell becomes <br>` |
| S3 | `test/csv.test.mjs` | `S3 — a line break inside a quoted field is field content` |
| S3 | `test/csv.test.mjs` | `S3 — a CRLF inside a quoted field is returned as LF` |
| S4 | `test/table-cli.test.mjs` | `S4 — an unclosed quote is refused` |
| S4 | `test/csv.test.mjs` | `S4 — an unclosed quote names the line where the field starts` |
| S4 | `test/csv.test.mjs` | `S4 — lines inside earlier quoted fields count` |
| S4 | `test/csv.test.mjs` | `S4 — a lone or doubled quote at the end of the input leaves the field open` |
| S5 | `test/table-cli.test.mjs` | `S5 — pipes are escaped` |
| S5 | `test/table.test.mjs` | `S5 — every pipe is escaped, in header and rows` |
| S5 | `test/table.test.mjs` | `S5 — backslashes are not escaped` |
| S6 | `test/table-cli.test.mjs` | `S6 — Windows line ends, a final line break and a byte order mark` |
| S6 | `test/table-cli.test.mjs` | `S6 — the byte order mark is not part of the first column name` |
| S6 | `test/csv.test.mjs` | `S6 — byte order mark, CRLF line ends and the final line break are dropped` |
| S6 | `test/csv.test.mjs` | `S6 — a byte order mark before a quoted field does not unquote it` |
| S6 | `test/csv.test.mjs` | `S6 — a missing final line break changes nothing` |
| S6 | `test/csv.test.mjs` | `S6 — only the final line break is dropped, a blank line is a record` |
| S6 | `test/csv.test.mjs` | `S6 — empty input has no records` |
| S6 | `test/csv.test.mjs` | `S6 — a carriage return without a line feed is ordinary text` |
| S7 | `test/table-cli.test.mjs` | `S7 — short rows are filled, long rows are refused` |
| S7 | `test/table.test.mjs` | `S7 — short rows are filled with empty cells` |
| S7 | `test/table.test.mjs` | `S7 — a long row is refused with its number, the header being row 1` |
| S8 | `test/table-cli.test.mjs` | `S8 — alignment` |
| S8 | `test/table-cli.test.mjs` | `S8 — center, a missing entry and a surplus entry` |
| S8 | `test/table-cli.test.mjs` | `S8 S9 S10 S11 S12 — all options together, before the file, the last repeat winning` |
| S8 | `test/table.test.mjs` | `S8 — left, right and center set the separator cells` |
| S8 | `test/table.test.mjs` | `S8 — a column without an entry stays unaligned` |
| S8 | `test/table.test.mjs` | `S8 — alignments apply to the output columns` |
| S8 | `test/table.test.mjs` | `S8 — unknown and surplus alignments are refused` |
| S9 | `test/table-cli.test.mjs` | `S9 — chosen columns` |
| S9 | `test/table-cli.test.mjs` | `S9 — column names are not trimmed` |
| S9 | `test/table-cli.test.mjs` | `S8 S9 S10 S11 S12 — all options together, before the file, the last repeat winning` |
| S9 | `test/table.test.mjs` | `S9 — chosen columns in the given order` |
| S9 | `test/table.test.mjs` | `S9 — a repeated name repeats the column, a double header means its first` |
| S9 | `test/table.test.mjs` | `S9 — a name that does not match exactly is refused` |
| S10 | `test/table-cli.test.mjs` | `S10 — another delimiter` |
| S10 | `test/table-cli.test.mjs` | `S10 — an empty delimiter and a quote are refused` |
| S10 | `test/table-cli.test.mjs` | `S10 — a line break as delimiter is refused` |
| S10 | `test/table-cli.test.mjs` | `S10 — a hyphen is taken as the value of the option` |
| S10 | `test/table-cli.test.mjs` | `S8 S9 S10 S11 S12 — all options together, before the file, the last repeat winning` |
| S10 | `test/csv.test.mjs` | `S10 — another delimiter splits the fields and a comma stays` |
| S10 | `test/csv.test.mjs` | `S10 — tab, pipe and dot work as delimiters` |
| S11 | `test/table-cli.test.mjs` | `S11 — sorted rows` |
| S11 | `test/table-cli.test.mjs` | `S8 S9 S10 S11 S12 — all options together, before the file, the last repeat winning` |
| S11 | `test/table.test.mjs` | `S11 — numbers sort by value and equal values keep their order both ways` |
| S11 | `test/table.test.mjs` | `S11 — sign, fraction, exponent and surrounding spaces are read as numbers` |
| S11 | `test/table.test.mjs` | `S11 — differently written equal numbers keep their order both ways` |
| S11 | `test/table.test.mjs` | `S11 — other cells follow the numbers in code unit order` |
| S11 | `test/table.test.mjs` | `S11 — a missing cell in a short row sorts as an empty cell` |
| S11 | `test/table.test.mjs` | `S11 — the sort column need not be shown, a double header means its first` |
| S11 | `test/table.test.mjs` | `S11 — an unknown sort column is named without the minus` |
| S12 | `test/table-cli.test.mjs` | `S12 — long cells are cut` |
| S12 | `test/table-cli.test.mjs` | `S12 — a width that is not a positive integer is refused` |
| S12 | `test/table-cli.test.mjs` | `S8 S9 S10 S11 S12 — all options together, before the file, the last repeat winning` |
| S12 | `test/table.test.mjs` | `S12 — a long cell keeps its first characters and an ellipsis` |
| S12 | `test/table.test.mjs` | `S12 — an escaped pipe or line break is never cut in half` |
| S12 | `test/table.test.mjs` | `S12 — the width counts code points` |
| S12 | `test/table.test.mjs` | `S12 — header cells are cut after columns are looked up` |
| S12 | `test/table.test.mjs` | `S12 — sorting uses the whole cell, not the cut one` |
| S13 | `test/table-cli.test.mjs` | `S13 — standard input` |
| S13 | `test/table-cli.test.mjs` | `S13 — options apply to standard input` |
| S13 | `test/table-cli.test.mjs` | `S13 — a large input is read and printed whole` |
| S14 | `test/table-cli.test.mjs` | `S14 — missing and unreadable input` |
| S14 | `test/table-cli.test.mjs` | `S14 — a second file name prints the usage line` |
| S14 | `test/table-cli.test.mjs` | `S14 — short options and --name=value are unknown options` |
| S14 | `test/table-cli.test.mjs` | `S14 — an option without a value is named` |
| S14 | `test/table-cli.test.mjs` | `S14 — a directory cannot be read` |
| S14 | `test/table-cli.test.mjs` | `S14 — arguments are checked first, then option values, then the file` |

17 tests in `test/csv.test.mjs`, 27 in `test/table.test.mjs`, 30 in `test/table-cli.test.mjs`. No `## Added during build` scenario, no command or device-or-person scenario.

Test-file placement: no existing test covered the feature; the three files were created under the dispatch brief's pre-authorized `Test-file placement` line.

## Open Interface Details

- **Line end after an error on stderr**: not decided by the spec. The tests accept the message lines with or without one final line break; everything else on stderr is compared exactly, and stdout must be empty.
- **Two-line errors**: for an unknown option or a missing value the error line comes first, then the usage line, as the spec orders them. A file that cannot be read prints the error line only.
- **Path in `cannot read`**: the path as given on the command line.
- **A delimiter that is a line break**: the test checks the exit status, the empty stdout and the message text before the value, not how the raw line break is printed.
- **`columns` on input without records**: `unknown column: <name>`, since an empty input has no header names.
- **Short row under `sort`**: the missing cell sorts as an empty cell, since the row is filled.
- **Cut and sort together**: sorting and column lookup use the whole field values, since the cut applies to cell text.
- **Not pinned, because the spec leaves them open**: which message wins when one input has several content errors, a delimiter outside the Basic Multilingual Plane, number forms such as `5.`, and `--max-width` with leading zeros.
- **Child processes run with `spawn`, not `spawnSync`**: on macOS with Node 22.12, `spawnSync` with the large standard input of the S13 test sometimes never returned (1 of 150 runs, and once in a suite run). `spawn` gave no hang in 1350 runs with that input.

## Red Reasons

- `test/csv.test.mjs`, all tests: `src/csv.mjs` not built yet; the file fails at import (`ERR_MODULE_NOT_FOUND`) and shows as one failing subtest.
- `test/table.test.mjs`, all tests: `src/table.mjs` not built yet; same import failure.
- `test/table-cli.test.mjs`, each test: `src/table-cli.mjs` not built yet; the child process exits 1 with a module-not-found trace.

## Run

`npm test`: 41 reported, 9 pass, 32 fail (30 command tests and the two files that fail at import). The 9 tests that existed before still pass.

## Discrimination check

The tests were run outside the worktree against a throwaway reference written from the spec: 74 of 74 pass. Each of 24 single-fault variants of it was then rejected by at least one test:

- parser: byte order mark kept; CRLF kept inside quotes; quoted lines not counted; record number instead of line number; blank lines dropped; comma always splits
- renderer: long row not checked with `columns`; row number off by one; numbers not trimmed; text sort; descending by reversing (order of equal rows lost); locale order; width in code units; cut at the exact width; input rows changed; lone carriage return kept; alignments counted against the input columns; last of two equal headers used
- command: second file ignored; exit status always 1; first of a repeated option wins; `-` not read as standard input; `process.exit` after writing; width read with `parseInt`
