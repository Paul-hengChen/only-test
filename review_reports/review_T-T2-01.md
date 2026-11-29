# Review — T-T2-01 / T-T2-02 (t2-sum)

covers: T-T2-01, T-T2-02

## Round 1 — APPROVED — by code-reviewer

## Summary
- Adds `sum(list)` (`src/sum.mjs`, 11 lines) as a left fold with `add` from `src/add.mjs`, initial value 0, and `test/sum.test.mjs` with one test per ticket scenario (S1, S2).
- Scope: the diff `c9aac0f...HEAD` touches only `src/sum.mjs`, `test/sum.test.mjs`, the Verification lines of `docs/tickets/T2.md`, `qa_reports/*t2*`, `specs/t2-sum.md` and `.current/t2/**`. `src/add.mjs`, `test/add.test.mjs` and `package.json` are untouched.
- Builder is not judge: sr-engineer's commit 3ba76fc changes only `src/sum.mjs`. Test file is by qa-engineer (1bb1557) and was not edited afterwards.
- Gates: `npm run build` exit 0; `npm test` 5/5 pass; `npm audit --audit-level=high` reports ENOLOCK (zero deps, no lockfile), so there is no HIGH/CRITICAL finding, the same call as the wave-1 judge.
- Verdict: APPROVED.

## AC Completeness
- S1 — implemented — src/sum.mjs:10 (`list.reduce((total, n) => add(total, n), 0)`); `sum([1, 2, 3, 4])` returns 10, computed with `add`.
- S2 — implemented — src/sum.mjs:10 (initial value 0, so `sum([])` returns 0).

## Correctness
No required findings.
- Implementation: a left fold with initial 0 is correct for S1 and S2. A non-number element reaches `add`, which throws its own TypeError, as the spec's Copy table says ("`sum` raises no error of its own").
- Tests, S1 (test/sum.test.mjs:30): it asserts `=== 10`, then uses a non-number probe to show the result comes from `add`. The probe needs a TypeError whose message is one of `add`'s own messages (read from `add` at run time, so no wording is pinned) and whose top stack frame is in `src/add.mjs`. Negative controls on a scratch copy outside the worktree: a `+` reduce fold fails S1, and a `+=` loop that throws `add`'s exact message from its own check also fails S1. The test rejects an implementation that does not use `add`.
- Tests, S2 (test/sum.test.mjs:56): strict `assert.equal(sum([]), 0)`. Negative control: a no-initial-value `reduce` with `add` fails S2 (it throws on an empty list).
- Named tests (4a): both Verification lines name tests that exist with those exact titles in `test/sum.test.mjs`, and each test checks its own scenario.
- Coverage: `node --test --experimental-test-coverage test/sum.test.mjs` gives 100% line, branch and function coverage for `src/sum.mjs`.
- recommended (test, T-T2-01): two contrived variants still pass S1. (a) A `+` loop that calls `add` only to validate each element. (b) `return list.length ? 10 : 0` with an `add` validation pass. A black-box test can only see `add` through its errors, and `mock.module` needs an experimental flag that `npm test` does not pass, so (a) cannot be caught without changing the test command. Adding a second value check to S1 (e.g. `sum([5, -2]) === 3`) would catch (b) at low cost. Neither variant is a real risk for this implementation, which is correct when read directly.

## Quality
No findings. The JSDoc on src/sum.mjs:3-8 states the contract (fold with `add`, error source, empty list gives 0) and adds no history or narration. The test comments are contract statements tied to ticket scenarios. Both files follow the style of `src/add.mjs` and `test/add.test.mjs` (ES module named export, `node:test` and `node:assert/strict`). No tracked file in the diff contains an absolute filesystem path (grep of added lines for `/Users/`, `/home/`, `/private/`, `C:\` found nothing).

## Architecture
No `specs/t2-sum-architecture.md` exists. `sum` depends only on `add`, as the spec requires; there is no new layering.

## Security
No findings. The change adds no input boundary, I/O, secrets or dependencies. Non-number input goes to `add`'s type check.

## Performance
No findings. The fold is O(n) with a single pass and no allocation beyond the reduce. It does not change any existing code.

## Verdict
APPROVED. Both scenarios are implemented and covered by tests that reject an implementation without `add`, scope and the builder/judge separation are clean, and the build, tests and audit pass. There are no required findings.
