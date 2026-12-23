import { greet } from "./greet.mjs";

export function greetAll(names) {
  return names.map((name) => greet(name));
}
