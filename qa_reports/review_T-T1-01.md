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
