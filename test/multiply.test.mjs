import { test } from "node:test";
import assert from "node:assert/strict";
import { multiply } from "../src/multiply.mjs";

// Contract (docs/tickets/T3.md S1): multiply is plain numeric
// multiplication — the result for two numbers is their product.
test("S1 — two numbers are multiplied", () => {
  assert.equal(multiply(3, 4), 12);
});

// Contract (docs/tickets/T3.md S2): a non-number is refused, not coerced
// ("3" * 4 would be 12), and the TypeError names the bad parameter `a`,
// not `b`. Wording is open; the name must follow "parameter"/"argument",
// since a bare /\ba\b/ matches the article in "must be a number".
const NAMES_PARAM_A = /\b(?:parameter|argument)\s+[`'"]?a\b/;
const NAMES_PARAM_B = /\b(?:parameter|argument)\s+[`'"]?b\b/;

test("S2 — a non-number is refused", () => {
  assert.throws(
    () => multiply("3", 4),
    (err) => {
      assert.ok(err instanceof TypeError, "expected a TypeError");
      assert.match(err.message, NAMES_PARAM_A, "message must name the bad parameter `a`");
      assert.doesNotMatch(err.message, NAMES_PARAM_B, "message must not blame parameter `b`");
      return true;
    },
  );
});
