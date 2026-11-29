import { test } from "node:test";
import assert from "node:assert/strict";
import { add } from "../src/add.mjs";
import { sum } from "../src/sum.mjs";

// The file URL of add's module, as V8 prints it in stack frames.
const ADD_MODULE_URL = new URL("../src/add.mjs", import.meta.url).href;

// The TypeError messages add itself produces for a bad `a` or a bad `b`.
// Taken from add at run time, so this file pins no wording of its own.
function messageOf(fn) {
  try {
    fn();
  } catch (err) {
    return err.message;
  }
  throw new Error("expected add to throw");
}
const ADD_MESSAGES = [messageOf(() => add("x", 1)), messageOf(() => add(1, "x"))];

// Contract (docs/tickets/T2.md S1): sum returns the total of the list AND
// that total is computed with `add` from src/add.mjs, not a re-implemented
// `+`. The 10 alone cannot tell the two apart, so the test also feeds a
// non-number element: add refuses it with a TypeError (T1 S2), while a plain
// `+` / reduce coerces it silently ("1234"-style string, no throw). Requiring
// that very TypeError — one of add's own messages, thrown from inside
// src/add.mjs (top stack frame) — rejects both a `+` fold and a sum that
// fakes add's error with its own check. node:test module mocking would need
// an experimental flag, which the project's test command does not pass.
test("S1 — a list is summed", () => {
  assert.equal(sum([1, 2, 3, 4]), 10);

  assert.throws(
    () => sum([1, "2", 3, 4]),
    (err) => {
      assert.ok(err instanceof TypeError, "a non-number element must raise a TypeError (from add)");
      assert.ok(
        ADD_MESSAGES.includes(err.message),
        `the TypeError must be add's own, got: ${err.message}`,
      );
      const topFrame = String(err.stack)
        .split("\n")
        .find((line) => line.trim().startsWith("at "));
      assert.ok(
        topFrame !== undefined && topFrame.includes(ADD_MODULE_URL),
        `the TypeError must be thrown inside src/add.mjs, top frame: ${topFrame}`,
      );
      return true;
    },
  );
});

// Contract (docs/tickets/T2.md S2): an empty list sums to 0 (the additive
// identity), so callers never special-case empty input — no throw, no
// undefined, no NaN.
test("S2 — an empty list sums to zero", () => {
  assert.equal(sum([]), 0);
});
