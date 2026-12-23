import { readFileSync } from "node:fs";

const DEFAULT_NAME_FILE = new URL("./default-name.json", import.meta.url);

function readDefaultName() {
  return JSON.parse(readFileSync(DEFAULT_NAME_FILE, "utf8")).name;
}

export function greet(name = readDefaultName()) {
  return `Hello, ${name}`;
}
