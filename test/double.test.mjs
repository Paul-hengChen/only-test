import { test } from "node:test";
import assert from "node:assert/strict";
import { double } from "../src/double.mjs";

const REFUSAL_MESSAGE = "double: parameter `n` must be a number";

function assertRefused(call, label) {
  assert.throws(call, (err) => {
    assert.ok(err instanceof TypeError, `${label}: expected a TypeError, got: ${err}`);
    assert.equal(err.message, REFUSAL_MESSAGE, `${label}: wrong message`);
    return true;
  }, `${label}: expected a throw`);
}

test("S1 — a number is doubled", () => {
  assert.equal(double(21), 42);
  assert.equal(double(0), 0);
});

test("S2 — a non-number is refused", () => {
  assertRefused(() => double("21"), 'double("21")');
  assertRefused(() => double(), "double()");
  assertRefused(() => double(null), "double(null)");
  assertRefused(() => double(true), "double(true)");
  assertRefused(() => double(21n), "double(21n)");
  assertRefused(() => double([21]), "double([21])");
});
