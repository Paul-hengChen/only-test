import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { greet } from "../src/greet.mjs";

const SRC_DIR = new URL("../src/", import.meta.url);
const PRINT_DEFAULT_GREETING =
  'import { greet } from "./src/greet.mjs"; process.stdout.write(greet());';

function defaultGreetingWithDataFile(t, content) {
  const root = mkdtempSync(join(tmpdir(), "greet-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  cpSync(SRC_DIR, join(root, "src"), { recursive: true });
  writeFileSync(join(root, "src", "default-name.json"), JSON.stringify(content));
  return execFileSync(process.execPath, ["--input-type=module", "-e", PRINT_DEFAULT_GREETING], {
    cwd: root,
    encoding: "utf8",
  });
}

test("S1 — greets the given name", () => {
  assert.equal(greet("Ada"), "Hello, Ada");
});

test("S2 — the default name comes from the data file", (t) => {
  const tracked = JSON.parse(readFileSync(new URL("default-name.json", SRC_DIR), "utf8"));
  assert.equal(tracked.name, "world");
  assert.equal(greet(), "Hello, world");
  assert.equal(defaultGreetingWithDataFile(t, { name: "Grace" }), "Hello, Grace");
});
