import { test } from "node:test";
import assert from "node:assert/strict";
import { subtract } from "../src/subtract.mjs";
import { difference } from "../src/difference.mjs";

const SUBTRACT_MODULE_URL = new URL("../src/subtract.mjs", import.meta.url).href;

function errorFrom(call) {
  try {
    call();
  } catch (err) {
    return err;
  }
  return assert.fail("expected the call to throw");
}

const SUBTRACT_MESSAGES = [
  errorFrom(() => subtract("x", 1)).message,
  errorFrom(() => subtract(1, "x")).message,
];

function assertRefusedBySubtract(call) {
  const err = errorFrom(call);
  assert.ok(err instanceof TypeError, `expected a TypeError, got: ${err}`);
  assert.ok(
    SUBTRACT_MESSAGES.includes(err.message),
    `the message must be one subtract gives, got: ${err.message}`,
  );
  const topFrame = err.stack.split("\n").find((line) => line.trim().startsWith("at "));
  assert.ok(
    topFrame?.includes(SUBTRACT_MODULE_URL),
    `the error must be raised inside src/subtract.mjs, top frame: ${topFrame}`,
  );
}

test("S1 — the rest of the list is subtracted from the first number", () => {
  assert.equal(difference([10, 3, 2]), 5);
  assert.equal(difference([3, 10, 2]), -9);
});

test("S2 — a single number is returned as it is", () => {
  assert.equal(difference([7]), 7);
});

test("S3 — an empty list gives zero", () => {
  assert.equal(difference([]), 0);
});

test("S4 — a non-number among several elements is refused by subtract", () => {
  assertRefusedBySubtract(() => difference([10, "3", 2]));
});

test("S5 — a sole non-number element is refused by subtract", () => {
  assertRefusedBySubtract(() => difference(["5"]));
});
