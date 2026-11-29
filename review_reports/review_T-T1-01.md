# Review — T-T1-01, T-T1-02 (t1-add)

covers: T-T1-01, T-T1-02

## Round 1 — CHANGES_REQUESTED — by code-reviewer

## Summary
- Adds `add(a, b)` as a named ES export in `src/add.mjs` (17 lines) and `test/add.test.mjs` (2 scenario tests), with spec, qa data and lane bookkeeping.
- Lane boundary: every changed file is in the owned set; `docs/tickets/T1.md` changes are confined to the two `Verification:` lines (permitted by the human ruling). No forbidden file touched (`package.json`, `tasks.md`, `specs/fanout-*.md`, `test/smoke.test.mjs` untouched).
- `npm test` on the clean committed tree: 3/3 pass.
- The implementation is correct. The S2 test is loose: it also passes when the message blames the wrong argument, or names no argument at all (negative control below).
- Verdict: CHANGES_REQUESTED (test defect, route to qa-engineer).

## AC Completeness
S1 — implemented — src/add.mjs:16 (`return a + b`); test/add.test.mjs:7-9
S2 — implemented in code, test proof is inadequate — src/add.mjs:10-15 throws `TypeError("add: parameter `a` must be a number")` for `add("2", 3)`; the test at test/add.test.mjs:15-24 cannot tell whether the message names the right argument (see Correctness F1)

## Correctness
- **F1 — required (test defect)** — test/add.test.mjs:20 `assert.match(err.message, /\ba\b/)`. The English article "a" in "must be a number" / "expected a number" satisfies the regex, so the assertion passes on wrong results. I ran a negative control on a copy outside the worktree, using the unmodified test file:
  - impl throwing `TypeError("add: parameter `b` must be a number")` for `add("2", 3)` (blames the wrong argument): S2 **ok**
  - impl throwing `TypeError("expected a number")` (names no argument): S2 **ok**
  Both outcomes break the ticket's "message names the bad argument", and the test passes both. Under SOP step 4, a loose assertion is a rejection reason. The committed implementation's own `b` message ("add: parameter `b` must be a number") also matches `/\ba\b/`, so this test does not tell the two branches apart.
  Fix direction (the wording stays an open interface detail; qa-engineer decides): assert on the parameter token instead of a bare word, e.g. `assert.match(err.message, /`a`/)` plus `assert.doesNotMatch(err.message, /`b`/)`, or `/\b(parameter|argument)\s+`?a`?\b/`. Record the pinned token in `qa_reports/tests_t1-add.md` Open Interface Details. The current implementation should already pass a corrected test. Re-run the negative controls above.
- Named tests (step 4a): both `Verification: test test/add.test.mjs — S1 — two numbers are added` and `— S2 — a non-number is refused` match existing top-level test titles exactly.
- Implementation: `typeof` checks run before `+`, so `"2" + 3 === "23"` coercion is prevented. Order is a then b, and `add("2", 3)` blames `a`. No logic findings.
- **optional** — `NaN`/`Infinity` count as numbers (`typeof NaN === "number"`). The ticket does not decide this, so it is not a finding against this diff. Noted for whoever specs T2 `sum`.
- Coverage: no coverage tooling configured (no c8/--experimental-test-coverage in `npm test`). Not measured. By inspection, both throw branches and the return are reachable, but the `b` branch has no test. That is acceptable because no scenario covers it.

## Quality
No findings. Naming and style (ES module, `node:test` + `node:assert/strict`) match `test/smoke.test.mjs`. Comments (src/add.mjs:1-8, test/add.test.mjs:5-6, 11-14) state contract/why (the coercion rationale), not narration. Kept.

## Architecture
No `specs/t1-add-architecture.md` (a qa → sr → reviewer chain with no architect). Single pure function, no layering concerns. Matches the spec's two-file cut.

## Security
No findings. The input is validated at the function boundary by `typeof`. No secrets, I/O or injection surface. Evidence files (`qa_reports/`, `specs/t1-add.md`, `.current/t1/`, this report) contain no absolute paths or usernames (grep clean).
- `npm audit --audit-level=high` → ENOLOCK. The repo has zero dependencies and no lockfile, and the spec forbids `package.json`/dependency changes. With no dependency tree there is nothing to audit, so I do not count this as a finding. **recommended** (repo-level, outside this lane): if dependencies are ever added, commit a lockfile so the audit gate can run.

## Performance
No findings. O(1), no allocation beyond the error path, no regression vs base (new file).

## Verdict
CHANGES_REQUESTED — the implementation satisfies S1 and S2, but the S2 test's `/\ba\b/` assertion passes when the message blames the wrong argument or names none, so it does not prove the scenario (test defect → qa-engineer).

## Round 2 — APPROVED — by code-reviewer

## Summary
- Round 1 F1 (S2 assertion `/\ba\b/` matched the article "a") was fixed by qa-engineer in 27a3ca4. S2 now requires `parameter`/`argument` followed by `a` (bare, quoted or backticked), and does not allow `b` to be named the same way. Titles are unchanged. `src/add.mjs` is unchanged since round 1.
- Lane boundary rechecked over the full diff against base: every file is in the owned set. `docs/tickets/T1.md` differs only on its two `Verification:` lines. `package.json`, the root `tasks.md` and `test/smoke.test.mjs` are untouched.
- `npm test` with the committed source and tests: 3/3 pass.
- Verdict: APPROVED.

## AC Completeness
S1 — implemented — src/add.mjs:16; test/add.test.mjs:7-9
S2 — implemented — src/add.mjs:10-15; test/add.test.mjs:18-31 (proof now discriminating, see Correctness)

## Correctness
- F1 (round 1) — resolved. I re-ran the mutation proof myself rather than relying on the one in `qa_reports/tests_t1-add.md`. I copied the committed test file outside the worktree and paired it with one `src/add.mjs` variant per run:
  - committed impl → S2 ok
  - "add: parameter `b` must be a number" (wrong argument) → S2 not ok ("message must name the bad parameter `a`")
  - "expected a number" (no argument) → S2 not ok
  - "add: parameter `a` or parameter `b` must be a number" (both) → S2 not ok ("message must not blame parameter `b`")
  These match qa's table. S1 stayed ok in every variant. The test now fails on every wrong outcome that round 1 found.
- Named tests (step 4a): both Verification lines still match the test titles exactly.
- **recommended (test, non-blocking)** — over-constraint trade-off. The pinned pattern also rejects messages that arguably satisfy "names the bad argument" but do not use the word `parameter`/`argument` before the name. I checked two such messages: "add: `a` must be a number" → S2 not ok, and "add: argument 1 must be a number" → S2 not ok. I am not counting this against the ticket. The ticket and spec leave the wording open ("exact wording is an interface detail left to qa-engineer and sr-engineer"), and qa recorded the narrowing as an open interface detail in `qa_reports/tests_t1-add.md`. A narrowing of open wording does not contradict S2, and SOP step 4 accepts it. The cost is brittleness: a wording-only refactor of the message (such as dropping "parameter") would turn S2 red without any behaviour change. If it is revisited, a pattern that also accepts a delimited token, such as `` /`a`|\b(?:parameter|argument)\s+['"]?a\b/ `` with a matching `b` negative, would keep the discrimination and drop the keyword requirement.
- **optional** (carried over from round 1) — `NaN`/`Infinity` pass the `typeof` guard. The ticket does not decide this. It is for whoever specs T2 `sum`.
- Coverage: no coverage tooling is configured, so coverage was not measured. The `b` throw branch is not covered by any test, and no scenario requires it.

## Quality
No findings. The new comment at test/add.test.mjs:11-17 explains why the bare `/\ba\b/` was dropped (contract and rationale, not narration). Kept.

## Architecture
No architecture spec. Unchanged from round 1. The single pure function fits the two-file cut.

## Security
No findings. Unchanged from round 1. A grep of the evidence files (`.current/t1/`, `qa_reports/`, `review_reports/`, `specs/`, `docs/tickets/T1.md`) found no absolute paths or usernames. `npm audit` ENOLOCK is still accepted: zero dependencies, no lockfile.

## Performance
No findings. O(1). No regression vs base.

## Verdict
APPROVED — S1 and S2 are implemented, and their tests now fail on every wrong outcome I tried. The remaining keyword-narrowing in S2 is an accepted, documented choice of open wording, so it does not block.
