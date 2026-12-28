export function subtract(a, b) {
  if (typeof a !== "number") {
    throw new TypeError("subtract: parameter `a` must be a number");
  }
  if (typeof b !== "number") {
    throw new TypeError("subtract: parameter `b` must be a number");
  }
  return a - b;
}
