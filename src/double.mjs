export function double(n) {
  if (typeof n !== "number") {
    throw new TypeError("double: parameter `n` must be a number");
  }
  return n * 2;
}
