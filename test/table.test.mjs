import { test } from "node:test";
import assert from "node:assert/strict";
import { renderTable } from "../src/table.mjs";

function lines(...rows) {
  return rows.map((row) => `${row}\n`).join("");
}

function assertRefused(rows, options, message) {
  assert.throws(
    () => renderTable(rows, options),
    (err) => {
      assert.ok(err instanceof Error);
      assert.equal(err.message, message);
      return true;
    },
  );
}

function firstColumn(table) {
  return table
    .trimEnd()
    .split("\n")
    .slice(2)
    .map((line) => line.slice(2, line.indexOf(" |", 1)));
}

test("S1 — header, separator and rows", () => {
  assert.equal(
    renderTable([
      ["name", "age"],
      ["Ada", "36"],
    ]),
    lines("| name | age |", "| --- | --- |", "| Ada | 36 |"),
  );
});

test("S1 — a header without rows gives two lines, no rows give no output", () => {
  assert.equal(renderTable([["name", "age"]]), lines("| name | age |", "| --- | --- |"));
  assert.equal(renderTable([]), "");
});

test("S1 — the input rows are not changed", () => {
  const rows = [
    ["name", "score"],
    ["b|b", "10"],
    ["a", "9"],
    ["c"],
  ];
  const copy = structuredClone(rows);
  renderTable(rows, { sort: "score", columns: ["score", "name"], maxWidth: 2 });
  assert.deepEqual(rows, copy);
});

test("S3 — every kind of line break in a cell becomes <br>", () => {
  assert.equal(
    renderTable([
      ["a\nb", "c"],
      ["one\ntwo\n\nthree", "x\r\ny\rz"],
    ]),
    lines("| a<br>b | c |", "| --- | --- |", "| one<br>two<br><br>three | x<br>y<br>z |"),
  );
});

test("S5 — every pipe is escaped, in header and rows", () => {
  assert.equal(
    renderTable([["h|1"], ["a|b"], ["||"]]),
    lines("| h\\|1 |", "| --- |", "| a\\|b |", "| \\|\\| |"),
  );
});

test("S5 — backslashes are not escaped", () => {
  assert.equal(renderTable([["p"], ["C:\\dir"]]), lines("| p |", "| --- |", "| C:\\dir |"));
});

test("S7 — short rows are filled with empty cells", () => {
  assert.equal(
    renderTable([["a", "b", "c"], ["1", "2"], [""]]),
    lines("| a | b | c |", "| --- | --- | --- |", "| 1 | 2 |  |", "|  |  |  |"),
  );
});

test("S7 — a long row is refused with its number, the header being row 1", () => {
  const rows = [
    ["a", "b", "c"],
    ["1", "2", "3"],
    ["1", "2", "3", "4"],
  ];
  assertRefused(rows, undefined, "row 3 has 4 fields, expected 3");
  assertRefused(rows, { columns: ["a"] }, "row 3 has 4 fields, expected 3");
  assertRefused(rows, { sort: "-a" }, "row 3 has 4 fields, expected 3");
});

test("S8 — left, right and center set the separator cells", () => {
  assert.equal(
    renderTable([["a", "b", "c"]], { align: ["left", "right", "center"] }),
    lines("| a | b | c |", "| :--- | ---: | :---: |"),
  );
});

test("S8 — a column without an entry stays unaligned", () => {
  assert.equal(
    renderTable([["a", "b"]], { align: ["right"] }),
    lines("| a | b |", "| ---: | --- |"),
  );
});

test("S8 — alignments apply to the output columns", () => {
  assert.equal(
    renderTable([["a", "b", "c"]], { columns: ["c", "a"], align: ["left", "right"] }),
    lines("| c | a |", "| :--- | ---: |"),
  );
});

test("S8 — unknown and surplus alignments are refused", () => {
  assertRefused([["a", "b"]], { align: ["left", "middle"] }, "unknown alignment: middle");
  assertRefused(
    [["a", "b"]],
    { align: ["left", "left", "left"] },
    "too many alignments: 3 for 2 columns",
  );
  assertRefused(
    [["a", "b"]],
    { columns: ["a"], align: ["left", "left"] },
    "too many alignments: 2 for 1 columns",
  );
});

test("S9 — chosen columns in the given order", () => {
  const rows = [
    ["name", "age", "city"],
    ["Ada", "36", "London"],
    ["Bob", "41"],
  ];
  assert.equal(
    renderTable(rows, { columns: ["city", "name"] }),
    lines("| city | name |", "| --- | --- |", "| London | Ada |", "|  | Bob |"),
  );
});

test("S9 — a repeated name repeats the column, a double header means its first", () => {
  assert.equal(
    renderTable(
      [
        ["x", "y", "x"],
        ["1", "2", "3"],
      ],
      { columns: ["x", "y", "x"] },
    ),
    lines("| x | y | x |", "| --- | --- | --- |", "| 1 | 2 | 1 |"),
  );
});

test("S9 — a name that does not match exactly is refused", () => {
  const rows = [["name", "age"]];
  assertRefused(rows, { columns: ["name", "town"] }, "unknown column: town");
  assertRefused(rows, { columns: ["Name"] }, "unknown column: Name");
  assertRefused(rows, { columns: [" age"] }, "unknown column:  age");
  assertRefused([], { columns: ["name"] }, "unknown column: name");
});

test("S11 — numbers sort by value and equal values keep their order both ways", () => {
  const rows = [
    ["name", "score"],
    ["b", "10"],
    ["a", "9"],
    ["c", "10"],
  ];
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "score" })), ["a", "b", "c"]);
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "-score" })), ["b", "c", "a"]);
});

test("S11 — sign, fraction, exponent and surrounding spaces are read as numbers", () => {
  const rows = [["n"], ["1e3"], ["+7"], ["2.5"], ["-10"], [" 30 "], ["-2"], ["0"]];
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "n" })), [
    "-10",
    "-2",
    "0",
    "2.5",
    "+7",
    " 30 ",
    "1e3",
  ]);
});

test("S11 — differently written equal numbers keep their order both ways", () => {
  const rows = [["n"], ["10.0"], ["11"], ["1e1"], ["10"]];
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "n" })), ["10.0", "1e1", "10", "11"]);
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "-n" })), ["11", "10.0", "1e1", "10"]);
});

test("S11 — other cells follow the numbers in code unit order", () => {
  const rows = [["n"], ["b"], ["\uFF5E"], ["0x10"], ["\u{1F600}"], ["B"], [""], ["Infinity"], ["100"], ["2"]];
  const ascending = ["2", "100", "", "0x10", "B", "Infinity", "b", "\u{1F600}", "\uFF5E"];
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "n" })), ascending);
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "-n" })), ascending.toReversed());
});

test("S11 — a missing cell in a short row sorts as an empty cell", () => {
  const rows = [["name", "score"], ["a", "x"], ["b"], ["c", "1"]];
  assert.deepEqual(firstColumn(renderTable(rows, { sort: "score" })), ["c", "b", "a"]);
});

test("S11 — the sort column need not be shown, a double header means its first", () => {
  const rows = [
    ["name", "k", "k"],
    ["a", "2", "1"],
    ["b", "1", "2"],
  ];
  assert.equal(
    renderTable(rows, { sort: "k", columns: ["name"] }),
    lines("| name |", "| --- |", "| b |", "| a |"),
  );
});

test("S11 — an unknown sort column is named without the minus", () => {
  assertRefused([["name", "-score"]], { sort: "points" }, "unknown column: points");
  assertRefused([["name", "-score"]], { sort: "-score" }, "unknown column: score");
});

test("S12 — a long cell keeps its first characters and an ellipsis", () => {
  assert.equal(
    renderTable([["text"], ["abcdefghijklmnopqrst"], ["abcdefghij"], ["abcdefghijk"]], { maxWidth: 10 }),
    lines("| text |", "| --- |", "| abcdefghi… |", "| abcdefghij |", "| abcdefghi… |"),
  );
});

test("S12 — an escaped pipe or line break is never cut in half", () => {
  assert.equal(
    renderTable([["t"], ["abcdefgh|klmnopqrstu"], ["abcdefgh\nklmnopqrstu"], ["|||||||||"]], { maxWidth: 10 }),
    lines(
      "| t |",
      "| --- |",
      "| abcdefgh\\|… |",
      "| abcdefgh<br>… |",
      `| ${"\\|".repeat(9)} |`,
    ),
  );
});

test("S12 — the width counts code points", () => {
  const face = "\u{1F600}";
  assert.equal(
    renderTable([["t"], [face.repeat(4)], [face.repeat(5)]], { maxWidth: 4 }),
    lines("| t |", "| --- |", `| ${face.repeat(4)} |`, `| ${face.repeat(3)}… |`),
  );
});

test("S12 — header cells are cut after columns are looked up", () => {
  assert.equal(
    renderTable(
      [
        ["description", "id"],
        ["b", "2"],
        ["a", "1"],
      ],
      { columns: ["description"], sort: "description", maxWidth: 5 },
    ),
    lines("| desc… |", "| --- |", "| a |", "| b |"),
  );
  assert.equal(renderTable([["ab"], ["c"]], { maxWidth: 1 }), lines("| … |", "| --- |", "| c |"));
});

test("S12 — sorting uses the whole cell, not the cut one", () => {
  const rows = [["t"], ["abcz"], ["abca"]];
  assert.equal(
    renderTable([["t", "n"], ["abcz", "1"], ["abca", "2"]], { sort: "t", maxWidth: 3 }),
    lines("| t | n |", "| --- | --- |", "| ab… | 2 |", "| ab… | 1 |"),
  );
  assert.equal(renderTable(rows, { sort: "t" }), lines("| t |", "| --- |", "| abca |", "| abcz |"));
});
