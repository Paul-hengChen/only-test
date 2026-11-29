import { test } from "node:test";
import assert from "node:assert/strict";
import { add } from "../src/add.mjs";

// Contract (docs/tickets/T1.md S1): add is plain numeric addition — the
// result for two numbers is their arithmetic sum, nothing else.
test("S1 — two numbers are added", () => {
  assert.equal(add(2, 3), 5);
});

// Contract (docs/tickets/T1.md S2): add refuses non-numbers instead of
// silently coercing ("2" + 3 would be "23"), and the TypeError tells the
// caller WHICH argument was bad. The message wording is left open by the
// spec; we pin only that it names the offending parameter `a` (and not `b`).
// A bare /\ba\b/ is not enough: the English article in "must be a number"
// would satisfy it, so the token must follow the word "parameter" or
// "argument" (optionally quoted/backticked).
const NAMES_PARAM_A = /\b(?:parameter|argument)\s+[`'"]?a\b/;
const NAMES_PARAM_B = /\b(?:parameter|argument)\s+[`'"]?b\b/;

test("S2 — a non-number is refused", () => {
  assert.throws(
    () => add("2", 3),
    (err) => {
      assert.ok(err instanceof TypeError, "expected a TypeError");
      assert.match(err.message, NAMES_PARAM_A, "message must name the bad parameter `a`");
      assert.doesNotMatch(err.message, NAMES_PARAM_B, "message must not blame parameter `b`");
      return true;
    },
  );
});
