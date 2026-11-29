import { add } from "./add.mjs";

/**
 * Sums a list of numbers by folding it with `add`, starting from 0.
 * A non-number element makes `add` throw its TypeError; an empty list is 0.
 * @param {number[]} list
 * @returns {number}
 */
export function sum(list) {
  return list.reduce((total, n) => add(total, n), 0);
}
