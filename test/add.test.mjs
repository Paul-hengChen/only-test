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
// spec; we pin only that it names the offending parameter `a`.
test("S2 — a non-number is refused", () => {
  assert.throws(
    () => add("2", 3),
    (err) => {
      assert.ok(err instanceof TypeError, "expected a TypeError");
      assert.match(err.message, /\ba\b/, "message must name the bad argument `a`");
      return true;
    },
  );
});
