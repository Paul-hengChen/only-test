import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { greetAll } from "../src/greet-all.mjs";

const SRC_DIR = new URL("../src/", import.meta.url);
const MARKED_GREET = "export function greet(name) { return `marked greeting for ${name}`; }\n";
const PRINT_GREETINGS =
  'import { greetAll } from "./src/greet-all.mjs"; process.stdout.write(JSON.stringify(greetAll(["Ada", "Grace"])));';

function greetingsWithMarkedGreet(t) {
  const root = mkdtempSync(join(tmpdir(), "greet-all-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  cpSync(SRC_DIR, join(root, "src"), { recursive: true });
  writeFileSync(join(root, "src", "greet.mjs"), MARKED_GREET);
  const output = execFileSync(process.execPath, ["--input-type=module", "-e", PRINT_GREETINGS], {
    cwd: root,
    encoding: "utf8",
  });
  return JSON.parse(output);
}

// The returned list alone cannot tell greet from a copied "Hello, " template,
// so the second assertion swaps src/greet.mjs for a marked one in a copy of src/.
test("S1 — one greeting for each name", (t) => {
  assert.deepEqual(greetAll(["Ada", "Grace"]), ["Hello, Ada", "Hello, Grace"]);
  assert.deepEqual(greetingsWithMarkedGreet(t), [
    "marked greeting for Ada",
    "marked greeting for Grace",
  ]);
});
