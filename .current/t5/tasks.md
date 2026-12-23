<!-- schema_version: 2 -->
# Tasks

## Active

- [x] T-T5-01 [P0] qa-engineer: write the S1 and S2 tests in test/greet.test.mjs, including one that shows the default name really comes from src/default-name.json (a hard-coded world must fail it) | depends_on: none
- [x] T-T5-02 [P0] sr-engineer: implement S1 and S2 — create src/default-name.json with {"name":"world"} and src/greet.mjs with the named export greet that reads the default name from that file | depends_on: T-T5-01
