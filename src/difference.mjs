import { subtract } from "./subtract.mjs";

export function difference(list) {
  if (list.length === 0) {
    return 0;
  }
  const [first, ...rest] = list;
  return rest.reduce((total, n) => subtract(total, n), subtract(first, 0));
}
