import { test } from "node:test";
import assert from "node:assert/strict";
import { multiply } from "../src/multiply.mjs";
import { product } from "../src/product.mjs";

// The file URL of multiply's module, as V8 prints it in stack frames.
const MULTIPLY_MODULE_URL = new URL("../src/multiply.mjs", import.meta.url).href;

// The TypeError messages multiply itself produces for a bad `a` or a bad `b`.
// Taken from multiply at run time, so this file pins no wording of its own.
function messageOf(fn) {
  try {
    fn();
  } catch (err) {
    return err.message;
  }
  throw new Error("expected multiply to throw");
}
const MULTIPLY_MESSAGES = [
  messageOf(() => multiply("x", 1)),
  messageOf(() => multiply(1, "x")),
];

// Contract (docs/tickets/T4.md S1): product returns the product of the list
// AND that product is computed with `multiply` from src/multiply.mjs, not a
// re-implemented `*`. The 24 alone cannot tell the two apart, so the test also
// feeds a non-number element: multiply refuses it with a TypeError, while a
// plain `*` / reduce coerces it silently ("2" * 3 === 6, no throw). Requiring
// that very TypeError — one of multiply's own messages, thrown from inside
// src/multiply.mjs (top stack frame) — rejects both a `*` fold and a product
// that fakes multiply's error with its own check. node:test module mocking
// would need an experimental flag, which the project's test command does not
// pass.
test("S1 — a list is multiplied", () => {
  assert.equal(product([1, 2, 3, 4]), 24);

  assert.throws(
    () => product([1, "2", 3, 4]),
    (err) => {
      assert.ok(err instanceof TypeError, "a non-number element must raise a TypeError (from multiply)");
      assert.ok(
        MULTIPLY_MESSAGES.includes(err.message),
        `the TypeError must be multiply's own, got: ${err.message}`,
      );
      const topFrame = String(err.stack)
        .split("\n")
        .find((line) => line.trim().startsWith("at "));
      assert.ok(
        topFrame !== undefined && topFrame.includes(MULTIPLY_MODULE_URL),
        `the TypeError must be thrown inside src/multiply.mjs, top frame: ${topFrame}`,
      );
      return true;
    },
  );
});

// Contract (docs/tickets/T4.md S2): an empty list multiplies to 1 (the
// multiplicative identity), so products compose and callers never
// special-case empty input — no throw, no undefined, no NaN, not 0.
test("S2 — an empty list multiplies to one", () => {
  assert.equal(product([]), 1);
});
