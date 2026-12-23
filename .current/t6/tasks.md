<!-- schema_version: 2 -->
# Tasks

## Active

- [ ] T-T6-01 [P0] qa-engineer: write test/csv.test.mjs for parseCsv (S2, S3, S4, S6, S10) | depends_on: none
- [ ] T-T6-02 [P0] qa-engineer: write test/table.test.mjs for renderTable (S1, S3, S5, S7, S8, S9, S11, S12) | depends_on: none
- [ ] T-T6-03 [P0] qa-engineer: write test/table-cli.test.mjs running the command for S1 to S14, CSV files written to the system temp directory | depends_on: none
- [ ] T-T6-04 [P0] sr-engineer: implement parseCsv in src/csv.mjs (S2, S3, S4, S6, S10) | depends_on: T-T6-01
- [ ] T-T6-05 [P0] sr-engineer: implement renderTable in src/table.mjs (S1, S3, S5, S7, S8, S9, S11, S12) | depends_on: T-T6-02
- [ ] T-T6-06 [P0] sr-engineer: implement the command in src/table-cli.mjs (S1 to S14: arguments, standard input, messages, exit status) | depends_on: T-T6-03, T-T6-04, T-T6-05
