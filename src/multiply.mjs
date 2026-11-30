/**
 * Multiplies two numbers.
 * Throws a TypeError naming the bad parameter (`a` checked before `b`)
 * instead of letting `*` coerce a non-number (e.g. "3" * 4 === 12).
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function multiply(a, b) {
  if (typeof a !== "number") {
    throw new TypeError("multiply: parameter `a` must be a number");
  }
  if (typeof b !== "number") {
    throw new TypeError("multiply: parameter `b` must be a number");
  }
  return a * b;
}
