import { multiply } from "./multiply.mjs";

/**
 * Multiplies a list of numbers by folding it with `multiply`, starting from 1.
 * A non-number element makes `multiply` throw its TypeError; an empty list is 1.
 * @param {number[]} list
 * @returns {number}
 */
export function product(list) {
  return list.reduce((total, n) => multiply(total, n), 1);
}
