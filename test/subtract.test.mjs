import { test } from "node:test";
import assert from "node:assert/strict";
import { subtract } from "../src/subtract.mjs";

const NAMES_PARAM_A = /[`'"]a[`'"]|\b(?:parameter|argument)\s+a\b/;
const NAMES_PARAM_B = /[`'"]b[`'"]|\b(?:parameter|argument)\s+b\b/;

function assertRefused(call, named, notNamed) {
  assert.throws(call, (err) => {
    assert.ok(err instanceof TypeError, "expected a TypeError");
    assert.match(err.message, named, "message must name the bad parameter");
    assert.doesNotMatch(err.message, notNamed, "message must not name the other parameter");
    return true;
  });
}

test("S1 — two numbers are subtracted", () => {
  assert.equal(subtract(5, 3), 2);
});

test("S2 — a non-number first argument is refused", () => {
  assertRefused(() => subtract("5", 3), NAMES_PARAM_A, NAMES_PARAM_B);
});

test("S3 — a non-number second argument is refused", () => {
  assertRefused(() => subtract(5, "3"), NAMES_PARAM_B, NAMES_PARAM_A);
});

test("S4 — the first argument is checked first", () => {
  assertRefused(() => subtract("5", "3"), NAMES_PARAM_A, NAMES_PARAM_B);
});
