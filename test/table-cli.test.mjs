import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const CLI = fileURLToPath(new URL("../src/table-cli.mjs", import.meta.url));
const USAGE =
  "usage: node src/table-cli.mjs <file> [--align <list>] [--columns <list>] [--delimiter <char>] [--sort <[-]column>] [--max-width <n>]";
const SCORES = "name,score\nb,10\na,9\nc,10\n";
const PEOPLE = "name,age,city\nAda,36,London\nBob,41,Paris\n";

let dir;
let fileCount = 0;

before(() => {
  dir = mkdtempSync(join(tmpdir(), "t6-table-cli-"));
});

after(() => {
  rmSync(dir, { recursive: true, force: true });
});

function csvFile(text) {
  fileCount += 1;
  const path = join(dir, `input-${fileCount}.csv`);
  writeFileSync(path, text);
  return path;
}

function run(args, input = "") {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [CLI, ...args]);
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.setEncoding("utf8").on("data", (chunk) => {
      stderr += chunk;
    });
    child.stdin.on("error", () => {});
    child.on("error", reject);
    child.on("close", (status) => resolve({ status, stdout, stderr }));
    child.stdin.end(input);
  });
}

function assertTable(result, ...lines) {
  assert.deepEqual(result, {
    status: 0,
    stdout: lines.map((line) => `${line}\n`).join(""),
    stderr: "",
  });
}

function assertRefused(result, status, ...lines) {
  assert.deepEqual(
    { ...result, stderr: result.stderr.replace(/\n$/, "").split("\n") },
    { status, stdout: "", stderr: lines },
  );
}

test("S1 — header and rows", async () => {
  assertTable(
    await run([csvFile("name,age\nAda,36\n")]),
    "| name | age |",
    "| --- | --- |",
    "| Ada | 36 |",
  );
});

test("S1 — a header alone prints two lines and an empty file prints nothing", async () => {
  assertTable(await run([csvFile("name,age\n")]), "| name | age |", "| --- | --- |");
  assertTable(await run([csvFile("")]));
});

test("S2 — quoted fields", async () => {
  assertTable(
    await run([csvFile('name,quote\n"Lovelace, Ada","said ""hi"""\n')]),
    "| name | quote |",
    "| --- | --- |",
    '| Lovelace, Ada | said "hi" |',
  );
});

test("S3 — a line break inside a quoted field", async () => {
  const table = ["| name | note |", "| --- | --- |", "| Ada | one<br>two |", "| Bob | x |"];
  assertTable(await run([csvFile('name,note\nAda,"one\ntwo"\nBob,x\n')]), ...table);
  assertTable(await run([csvFile('name,note\r\nAda,"one\r\ntwo"\r\nBob,x\r\n')]), ...table);
});

test("S4 — an unclosed quote is refused", async () => {
  assertRefused(
    await run([csvFile('name,note\n"Ada\nLovelace",x\nBob,"open\nmore\n')]),
    1,
    "error: unclosed quote starting on line 4",
  );
});

test("S5 — pipes are escaped", async () => {
  assertTable(await run([csvFile("v|w\na|b\n")]), "| v\\|w |", "| --- |", "| a\\|b |");
});

test("S6 — Windows line ends, a final line break and a byte order mark", async () => {
  assertTable(
    await run([csvFile("\uFEFFname,age\r\nAda,36\r\n")]),
    "| name | age |",
    "| --- | --- |",
    "| Ada | 36 |",
  );
});

test("S6 — the byte order mark is not part of the first column name", async () => {
  assertTable(
    await run([csvFile("\uFEFFname,age\r\nAda,36\r\n"), "--columns", "name"]),
    "| name |",
    "| --- |",
    "| Ada |",
  );
});

test("S7 — short rows are filled, long rows are refused", async () => {
  assertTable(
    await run([csvFile("a,b,c\n1,2\n")]),
    "| a | b | c |",
    "| --- | --- | --- |",
    "| 1 | 2 |  |",
  );
  assertRefused(
    await run([csvFile("a,b,c\n1,2,3\n1,2,3,4\n")]),
    1,
    "error: row 3 has 4 fields, expected 3",
  );
});

test("S8 — alignment", async () => {
  const file = csvFile("name,age\nAda,36\n");
  assertTable(
    await run([file, "--align", "left,right"]),
    "| name | age |",
    "| :--- | ---: |",
    "| Ada | 36 |",
  );
  assertRefused(await run([file, "--align", "left,middle"]), 1, "error: unknown alignment: middle");
});

test("S8 — center, a missing entry and a surplus entry", async () => {
  const file = csvFile("name,age\n");
  assertTable(await run([file, "--align", "center"]), "| name | age |", "| :---: | --- |");
  assertRefused(
    await run([file, "--align", "left,right,left"]),
    1,
    "error: too many alignments: 3 for 2 columns",
  );
});

test("S9 — chosen columns", async () => {
  const file = csvFile(PEOPLE);
  assertTable(
    await run([file, "--columns", "city,name"]),
    "| city | name |",
    "| --- | --- |",
    "| London | Ada |",
    "| Paris | Bob |",
  );
  assertRefused(await run([file, "--columns", "city,town"]), 1, "error: unknown column: town");
});

test("S9 — column names are not trimmed", async () => {
  assertRefused(
    await run([csvFile(PEOPLE), "--columns", "city, name"]),
    1,
    "error: unknown column:  name",
  );
});

test("S10 — another delimiter", async () => {
  const file = csvFile("name;note\nAda;1,5\n");
  assertTable(
    await run([file, "--delimiter", ";"]),
    "| name | note |",
    "| --- | --- |",
    "| Ada | 1,5 |",
  );
  assertRefused(
    await run([file, "--delimiter", ";;"]),
    1,
    "error: delimiter must be a single character other than a quote or line break: ;;",
  );
});

test("S10 — an empty delimiter and a quote are refused", async () => {
  const file = csvFile("a,b\n");
  for (const value of ["", '"']) {
    assertRefused(
      await run([file, "--delimiter", value]),
      1,
      `error: delimiter must be a single character other than a quote or line break: ${value}`,
    );
  }
});

test("S10 — a line break as delimiter is refused", async () => {
  const file = csvFile("a,b\n");
  for (const value of ["\n", "\r"]) {
    const result = await run([file, "--delimiter", value]);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.ok(
      result.stderr.startsWith(
        "error: delimiter must be a single character other than a quote or line break: ",
      ),
      result.stderr,
    );
  }
});

test("S10 — a hyphen is taken as the value of the option", async () => {
  assertTable(await run([csvFile("a-b\n1-2\n"), "--delimiter", "-"]), "| a | b |", "| --- | --- |", "| 1 | 2 |");
});

test("S11 — sorted rows", async () => {
  const file = csvFile(SCORES);
  assertTable(
    await run([file, "--sort", "score"]),
    "| name | score |",
    "| --- | --- |",
    "| a | 9 |",
    "| b | 10 |",
    "| c | 10 |",
  );
  assertTable(
    await run([file, "--sort", "-score"]),
    "| name | score |",
    "| --- | --- |",
    "| b | 10 |",
    "| c | 10 |",
    "| a | 9 |",
  );
  assertRefused(await run([file, "--sort", "points"]), 1, "error: unknown column: points");
  assertRefused(await run([file, "--sort", "-points"]), 1, "error: unknown column: points");
});

test("S12 — long cells are cut", async () => {
  assertTable(
    await run([csvFile("text\nabcdefghijklmnopqrst\nabcdefgh|klmnopqrstu\n"), "--max-width", "10"]),
    "| text |",
    "| --- |",
    "| abcdefghi… |",
    "| abcdefgh\\|… |",
  );
});

test("S12 — a width that is not a positive integer is refused", async () => {
  const file = csvFile("text\nabc\n");
  for (const value of ["0", "-1", "1.5", "abc", "10px", ""]) {
    assertRefused(
      await run([file, "--max-width", value]),
      1,
      `error: max width must be a positive integer: ${value}`,
    );
  }
});

test("S13 — standard input", async () => {
  const text = "\uFEFFname,city\r\nZoë,\"Kraków\r\nPoland\"\r\nAda,a|b\r\n";
  const fromInput = await run(["-"], text);
  assertTable(
    fromInput,
    "| name | city |",
    "| --- | --- |",
    "| Zoë | Kraków<br>Poland |",
    "| Ada | a\\|b |",
  );
  assert.deepEqual(fromInput, await run([csvFile(text)]));
});

test("S13 — options apply to standard input", async () => {
  assertTable(await run(["--columns", "name", "-", "--sort", "score"], SCORES), "| name |", "| --- |", "| a |", "| b |", "| c |");
});

test("S13 — a large input is read and printed whole", async () => {
  const cells = Array.from({ length: 20000 }, (_, index) => `${index} żółć €`);
  assertTable(
    await run(["-"], `text\n${cells.join("\n")}\n`),
    "| text |",
    "| --- |",
    ...cells.map((cell) => `| ${cell} |`),
  );
});

test("S14 — missing and unreadable input", async () => {
  const missing = join(dir, "missing.csv");
  assertRefused(await run([]), 2, USAGE);
  assertRefused(await run([csvFile(SCORES), "--verbose"]), 2, "error: unknown option: --verbose", USAGE);
  assertRefused(await run([missing]), 2, `error: cannot read ${missing}`);
});

test("S14 — a second file name prints the usage line", async () => {
  assertRefused(await run([csvFile(SCORES), csvFile(SCORES)]), 2, USAGE);
});

test("S14 — short options and --name=value are unknown options", async () => {
  const file = csvFile(SCORES);
  for (const option of ["-x", "--sort=score"]) {
    assertRefused(await run([file, option]), 2, `error: unknown option: ${option}`, USAGE);
  }
});

test("S14 — an option without a value is named", async () => {
  const file = csvFile(SCORES);
  for (const option of ["--align", "--columns", "--delimiter", "--sort", "--max-width"]) {
    assertRefused(await run([file, option]), 2, `error: missing value for ${option}`, USAGE);
  }
});

test("S14 — a directory cannot be read", async () => {
  assertRefused(await run([dir]), 2, `error: cannot read ${dir}`);
});

test("S14 — arguments are checked first, then option values, then the file", async () => {
  const missing = join(dir, "missing.csv");
  assertRefused(
    await run([missing, "--delimiter", ";;", "--verbose"]),
    2,
    "error: unknown option: --verbose",
    USAGE,
  );
  assertRefused(await run(["--delimiter", ";;"]), 2, USAGE);
  assertRefused(
    await run([missing, "--delimiter", ";;"]),
    1,
    "error: delimiter must be a single character other than a quote or line break: ;;",
  );
  assertRefused(
    await run([missing, "--max-width", "0"]),
    1,
    "error: max width must be a positive integer: 0",
  );
  assertRefused(await run([missing, "--align", "middle"]), 1, "error: unknown alignment: middle");
  assertRefused(await run([missing, "--columns", "town"]), 2, `error: cannot read ${missing}`);
});

test("S8 S9 S10 S11 S12 — all options together, before the file, the last repeat winning", async () => {
  assertTable(
    await run([
      "--sort",
      "name",
      "--sort",
      "-age",
      "--delimiter",
      ";",
      "--columns",
      "city,name",
      "--align",
      "right,center",
      "--max-width",
      "5",
      csvFile("name;age;city\nAda;36;London\nBob;41;Paris\nCy;7;a|b\n"),
    ]),
    "| city | name |",
    "| ---: | :---: |",
    "| Paris | Bob |",
    "| Lond… | Ada |",
    "| a\\|b | Cy |",
  );
});
