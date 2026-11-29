/**
 * Adds two numbers.
 * Throws a TypeError naming the bad parameter (`a` checked before `b`)
 * instead of letting `+` coerce a non-number (e.g. "2" + 3 === "23").
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function add(a, b) {
  if (typeof a !== "number") {
    throw new TypeError("add: parameter `a` must be a number");
  }
  if (typeof b !== "number") {
    throw new TypeError("add: parameter `b` must be a number");
  }
  return a + b;
}
