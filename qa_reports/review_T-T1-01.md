# Judge report — T-T1-01, T-T1-02 (t1-add)

covers: T-T1-01, T-T1-02

## Round 1 — CHANGES_REQUESTED — by code-reviewer

## Expected-Red Diff
Manifest: `qa_reports/expected-red_t1-add.txt` (2 entries). Actual reds in `npm test` on the clean committed tree: none.
- test/add.test.mjs | S1 — two numbers are added — on manifest, now green — built (T-T1-02).
- test/add.test.mjs | S2 — a non-number is refused — on manifest, now green — built (T-T1-02). Green status does not prove S2, see AC log and review F1.
- Off-manifest reds: none (smoke test green).

## AC Execution Log
- S1 — npm test (test/add.test.mjs — S1 — two numbers are added) — ok, exit 0 — pass
- S2 — npm test (test/add.test.mjs — S2 — a non-number is refused) — ok, exit 0, but the negative control shows the assertion also passes for a wrong-argument message ("parameter `b` must be a number") and for an unnamed message ("expected a number"), so the run does not prove the scenario — fail

Suite: `npm test` → tests 3, pass 3, fail 0.
## 2026-11-29T15:00:38.319Z — FAIL — by code-reviewer

suite-result: 3/3 passed (server-recorded from qa_suite_result; command: npm test)

CHANGES_REQUESTED (test defect -> qa-engineer). F1 required: test/add.test.mjs:20 assert.match(err.message, /\ba\b/) also matches the English article 'a'. Negative control on an out-of-worktree copy with the unmodified test: an impl throwing "add: parameter `b` must be a number" for add("2",3) passes S2; an impl throwing "expected a number" passes S2. The test therefore cannot prove 'message names the bad argument'. Fix direction (wording stays open, qa decides): assert on the parameter token, e.g. /`a`/ plus doesNotMatch /`b`/, or /\b(parameter|argument)\s+`?a`?\b/; record the pinned token in qa_reports/tests_t1-add.md. The current src/add.mjs should pass a corrected test. Implementation sound (typeof guards before +, a checked before b). Lane boundary clean; T1.md edits limited to Verification lines. Evidence files contain no absolute paths or usernames. npm audit ENOLOCK accepted (zero deps, no lockfile, deps out of scope). Expected-red manifest: S1, S2 both green, no off-manifest reds.


## Round 2 — APPROVED — by code-reviewer

## Expected-Red Diff
Manifest: `qa_reports/expected-red_t1-add.txt` (2 entries, unchanged). Actual reds in `npm test` with the committed source and tests: none.
- test/add.test.mjs | S1 — two numbers are added — on manifest, now green — built (T-T1-02).
- test/add.test.mjs | S2 — a non-number is refused — on manifest, now green — built (T-T1-02). The tightened assertion is confirmed discriminating by an independent mutation run (wrong-arg, no-arg and both-named variants all go red).
- Off-manifest reds: none (smoke test green).

## AC Execution Log
- S1 — npm test (test/add.test.mjs — S1 — two numbers are added) — ok, exit 0 — pass
- S2 — npm test (test/add.test.mjs — S2 — a non-number is refused) — ok, exit 0; mutation controls red as expected — pass

Suite: `npm test` → tests 3, pass 3, fail 0.
## 2026-11-29T15:04:14.798Z — PASS — by code-reviewer

suite-result: 3/3 passed (server-recorded from qa_suite_result; command: npm test)

APPROVED (round 2). F1 resolved: S2 now asserts /\b(?:parameter|argument)\s+[`'"]?a\b/ and doesNotMatch the b equivalent. Independent mutation run (out-of-worktree copy, committed test): wrong-arg "parameter `b`" -> red; "expected a number" -> red; both-named -> red; committed impl -> green. S1 green throughout. Recommended (non-blocking): the keyword requirement also rejects arguably-valid wordings ("`a` must be a number", "argument 1 ..."); accepted as a documented narrowing of open wording, not a contradiction of S2. Optional: NaN/Infinity pass typeof guard (ticket silent). Lane boundary clean; T1.md diff limited to Verification lines; evidence files contain no absolute paths/usernames; npm audit ENOLOCK accepted (zero deps). Expected-red manifest: both entries green, no off-manifest reds.

