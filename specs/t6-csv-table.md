# t6-csv-table

## Problem Statement
The project cannot turn a CSV file into a Markdown table. T6 adds a parser (`src/csv.mjs`), a renderer (`src/table.mjs`) and a command (`node src/table-cli.mjs <file> [options]`) that joins them, with no dependency.

## User Stories
- As a writer of Markdown, I want to run one command on a CSV file and paste the printed table into a document.
- As a writer of Markdown, I want to choose, order, sort, align and shorten columns without editing the CSV file.
- As a caller of the command in a script, I want errors on stderr and a distinct exit status.

## Acceptance Criteria
Ticket: docs/tickets/T6.md

Scenarios: S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14 (no `## Added during build` scenarios).

## Interfaces
ES modules, Node 22, `node:` built-ins only. These are the contract for qa-engineer and sr-engineer.

### `src/csv.mjs`
`export function parseCsv(text, { delimiter = "," } = {})` returns `string[][]`: one array of fields per record, the header record included.

- `delimiter` is one character; `parseCsv` does not validate it (the command does).
- One leading byte order mark (U+FEFF) is dropped.
- A record ends at `\n` or `\r\n`. The final line end adds no record. Empty input returns `[]`. A blank line elsewhere is the record `[""]`.
- A field that starts with `"` is quoted: `""` is one `"`, the delimiter and line ends are field content, and a `\r\n` inside it is returned as `\n`. Text between the closing quote and the next delimiter or line end is appended to the field as written.
- A `"` that is not the first character of a field is ordinary text. A `\r` not followed by `\n` is ordinary text.
- An unclosed quoted field throws an `Error` whose `message` is `unclosed quote starting on line <n>` and whose `line` property is `<n>`: the 1-based physical line of the input on which the field's opening quote stands (lines inside earlier quoted fields count).

### `src/table.mjs`
`export function renderTable(rows, { align, columns, sort, maxWidth } = {})` returns the table as one string. `rows` is the output of `parseCsv` (`rows[0]` is the header). It does not change `rows`.

- Output lines: header, separator, one per data row, each `"| " + cells.join(" | ") + " |"` and each ending with `\n`. An empty cell therefore gives two spaces between the pipes. `rows` of `[]` returns `""` when no option names a column or alignment. A header without data rows gives two lines.
- The number of columns is the header's field count. A shorter data row is filled with empty fields. A longer data row throws `row <n> has <k> fields, expected <m>`, where `<n>` is the record number with the header as row 1. Every row is checked, whatever the options.
- `sort`: a column name, or `-` followed by a column name for descending order. A leading `-` always means descending. The name is looked up in the input header, so the column need not be among `columns`. A cell is a number when, trimmed, it is a decimal number with optional sign, fraction and exponent. Ascending order is: numbers by value, then every other cell (the empty cell included) by UTF-16 code unit order. Descending reverses that order. Rows with equal values keep their input order in both directions.
- `columns`: array of header names, matched exactly; the output holds those columns in that order. A repeated name repeats the column. A header name that occurs twice resolves to its first occurrence (also for `sort`).
- `align`: array of `left`, `right`, `center`, applied to the output columns in order. Separator cells are `:---`, `---:`, `:---:`; a column without an entry, and every column when `align` is absent, is `---`.
- `maxWidth`: positive integer, counted in code points of the field value before escaping, header cells included. A longer value becomes its first `maxWidth - 1` code points followed by `…` (U+2026).
- Cell text, applied after the cut: every `|` becomes `\|`; every `\r\n`, `\n` or `\r` becomes `<br>`. So neither `\|` nor `<br>` is ever cut in half. Backslashes are not escaped.
- Errors are `Error` objects whose `message` is exactly one of the strings in *Copy / Strings*: `unknown alignment: <value>`, `too many alignments: <k> for <m> columns`, `unknown column: <name>` (for `sort`, the name without the `-`), and the long-row message above.

### `src/table-cli.mjs`
`node src/table-cli.mjs <file> [options]`; no exports. Tests run it as a child process.

- Options: `--align <a,b,…>`, `--columns <a,b,…>`, `--delimiter <char>`, `--sort <[-]column>`, `--max-width <n>`. An option's value is always the next argument, even when it starts with `-`. Options may stand before or after the file. A repeated option: the last one wins. `--name=value` is not supported (it is an unknown option).
- `--align` and `--columns` values are split at every `,` with no trimming.
- `<file>` of `-` reads standard input. Input is read as UTF-8.
- Success: the table on stdout, nothing on stderr, exit 0.
- Exit 2 (stderr, nothing on stdout): no file name or a second file name (usage line); an unknown option (an argument starting with `-` other than `-` itself), or an option with no value (error line naming the option, then the usage line); a file that cannot be read (error line naming the path).
- Exit 1 (stderr, nothing on stdout): a `--delimiter` that is not exactly one character, or is `"`, `\n` or `\r`; a `--max-width` that is not a positive integer; an error thrown by `parseCsv` or `renderTable`, printed as `error: <message>`.
- Order of checks: arguments (exit 2), then option values (exit 1, unknown alignment names included), then reading the file (exit 2), then CSV content and columns (exit 1).
- Set `process.exitCode`; do not call `process.exit` after writing output.

## Copy / Strings
| string id | exact text (quote verbatim) | source |
|---|---|---|
| usage | `usage: node src/table-cli.mjs <file> [--align <list>] [--columns <list>] [--delimiter <char>] [--sort <[-]column>] [--max-width <n>]` | authored-here: ticket S14 asks for a usage line without wording |
| err-unknown-option | `error: unknown option: <option>` | authored-here: error text, S14 |
| err-missing-value | `error: missing value for <option>` | authored-here: error text, S14 |
| err-read | `error: cannot read <path>` | authored-here: error text, S14 |
| err-delimiter | `error: delimiter must be a single character other than a quote or line break: <value>` | authored-here: error text, S10 |
| err-max-width | `error: max width must be a positive integer: <value>` | authored-here: error text, S12 option |
| err-quote | `unclosed quote starting on line <n>` | authored-here: error text, S4 |
| err-long-row | `row <n> has <k> fields, expected <m>` | authored-here: error text, S7 |
| err-alignment | `unknown alignment: <value>` | authored-here: error text, S8 |
| err-too-many-alignments | `too many alignments: <k> for <m> columns` | authored-here: error text, S8 option |
| err-column | `unknown column: <name>` | authored-here: error text, S9 and S11 |
| cut-mark | `…` | ticket T6 S12 |

The command prints the `err-quote`, `err-long-row`, `err-alignment`, `err-too-many-alignments` and `err-column` messages with the prefix `error: `.

## Visual Tokens
| token id | property | value (quote verbatim) | source |
|---|---|---|---|
| N/A | — | — | feature has no visual literals |

## Visual Widgets
| widget id | description | source-node |
|---|---|---|
| N/A | — | feature has no non-primitive widgets |

## Out of Scope
- Any dependency, `package.json` or schema change.
- Fixture files: tests write their CSV files to the system temp directory.
- Any file outside the six in *Cut* and this lane's bookkeeping paths.

## Dependencies / Prerequisites
No blocking ticket. `package.json` is already `type: module`; `npm test` runs `node --test test/*.test.mjs`; `npm run build` is a no-op. Choices the scenarios leave open are recorded in the ticket file under `## Decisions made during the work`.

## Task coverage
| task | role | files | scenarios |
|---|---|---|---|
| T-T6-01 | qa-engineer | `test/csv.test.mjs` | S2, S3, S4, S6, S10 |
| T-T6-02 | qa-engineer | `test/table.test.mjs` | S1, S3, S5, S7, S8, S9, S11, S12 |
| T-T6-03 | qa-engineer | `test/table-cli.test.mjs` | S1 to S14 through the command |
| T-T6-04 | sr-engineer | `src/csv.mjs` | S2, S3, S4, S6, S10 |
| T-T6-05 | sr-engineer | `src/table.mjs` | S1, S3, S5, S7, S8, S9, S11, S12 |
| T-T6-06 | sr-engineer | `src/table-cli.mjs` | S1 to S14 (argument handling, input, exit status) |

Chain: qa-engineer, sr-engineer, code-reviewer. No architect hop: the three module interfaces are settled above.

## Cut
| id | desc | depends_on | est. files | touches |
|---|---|---|---|---|
| T6 | CSV file to Markdown table command with parser, renderer and tests (S1 to S14) | — | 6 | `src/csv.mjs`, `src/table.mjs`, `src/table-cli.mjs`, `test/csv.test.mjs`, `test/table.test.mjs`, `test/table-cli.test.mjs` |

## Gate Summary
- Scope Decision: single feature `t6-csv-table`, one cut, one ticket (T6). Non-design (no `design/<feature>.md`).
- Parallel-Lane Cut: none; this is one manifest lane, cut serially.
- Resource Audit: no external references in the ticket or the manifest row; no `external_refs`.
- Question Batch / Ambiguity: none; batch lane, open details are decided and recorded in the ticket.
- Design gates: not applicable.
- Task size: each sr-engineer task is one file, well under 300 lines.
