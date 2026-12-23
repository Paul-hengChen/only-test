import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCsv } from "../src/csv.mjs";

const BOM = "\uFEFF";

function assertUnclosed(text, line) {
  assert.throws(
    () => parseCsv(text),
    (err) => {
      assert.ok(err instanceof Error);
      assert.equal(err.message, `unclosed quote starting on line ${line}`);
      assert.equal(err.line, line);
      return true;
    },
  );
}

test("S2 — quoted fields keep delimiters and unescape doubled quotes", () => {
  assert.deepEqual(parseCsv('name,quote\n"Lovelace, Ada","said ""hi"""\n'), [
    ["name", "quote"],
    ["Lovelace, Ada", 'said "hi"'],
  ]);
});

test("S2 — an empty quoted field is an empty field", () => {
  assert.deepEqual(parseCsv('a,b,c\n"",x,""\n'), [
    ["a", "b", "c"],
    ["", "x", ""],
  ]);
});

test("S2 — text after a closing quote is appended as written", () => {
  assert.deepEqual(parseCsv('a,b\n"x"yz,"p" q\n'), [
    ["a", "b"],
    ["xyz", "p q"],
  ]);
});

test("S2 — a quote inside an unquoted field is ordinary text", () => {
  assert.deepEqual(parseCsv('a,b\n5" pipe,x"y"\n'), [
    ["a", "b"],
    ['5" pipe', 'x"y"'],
  ]);
});

test("S3 — a line break inside a quoted field is field content", () => {
  assert.deepEqual(parseCsv('a,b\n"one\ntwo",x\n'), [
    ["a", "b"],
    ["one\ntwo", "x"],
  ]);
});

test("S3 — a CRLF inside a quoted field is returned as LF", () => {
  assert.deepEqual(parseCsv('a,b\r\n"one\r\ntwo",x\r\n'), [
    ["a", "b"],
    ["one\ntwo", "x"],
  ]);
});

test("S4 — an unclosed quote names the line where the field starts", () => {
  assertUnclosed('a,b\n1,2\n3,"open\nmore\n', 3);
});

test("S4 — lines inside earlier quoted fields count", () => {
  assertUnclosed('a,b\n"one\ntwo\nthree",x\n1,"open', 5);
  assertUnclosed('a,b\r\n"one\r\ntwo",x\r\n1,"open\r\nmore\r\n', 4);
  assertUnclosed('a,b\n"one\ntwo","open\n', 3);
});

test("S4 — a lone or doubled quote at the end of the input leaves the field open", () => {
  assertUnclosed('a,"', 1);
  assertUnclosed('a\n"b""', 2);
});

test("S6 — byte order mark, CRLF line ends and the final line break are dropped", () => {
  assert.deepEqual(parseCsv(`${BOM}name,age\r\nAda,36\r\n`), [
    ["name", "age"],
    ["Ada", "36"],
  ]);
});

test("S6 — a byte order mark before a quoted field does not unquote it", () => {
  assert.deepEqual(parseCsv(`${BOM}"last, first",age\n`), [["last, first", "age"]]);
});

test("S6 — a missing final line break changes nothing", () => {
  assert.deepEqual(parseCsv("a,b\n1,2"), parseCsv("a,b\n1,2\n"));
  assert.deepEqual(parseCsv("a,b\n1,"), [
    ["a", "b"],
    ["1", ""],
  ]);
});

test("S6 — only the final line break is dropped, a blank line is a record", () => {
  assert.deepEqual(parseCsv("a\n\n1\n"), [["a"], [""], ["1"]]);
  assert.deepEqual(parseCsv("a\r\n1\r\n\r\n"), [["a"], ["1"], [""]]);
});

test("S6 — empty input has no records", () => {
  assert.deepEqual(parseCsv(""), []);
  assert.deepEqual(parseCsv(BOM), []);
});

test("S6 — a carriage return without a line feed is ordinary text", () => {
  assert.deepEqual(parseCsv("a,b\n1\r2,3\n"), [
    ["a", "b"],
    ["1\r2", "3"],
  ]);
});

test("S10 — another delimiter splits the fields and a comma stays", () => {
  assert.deepEqual(parseCsv('name;note\nAda;"x;y"\nBob;1,5\n', { delimiter: ";" }), [
    ["name", "note"],
    ["Ada", "x;y"],
    ["Bob", "1,5"],
  ]);
});

test("S10 — tab, pipe and dot work as delimiters", () => {
  for (const delimiter of ["\t", "|", "."]) {
    assert.deepEqual(parseCsv(`a${delimiter}b\n1${delimiter}2\n`, { delimiter }), [
      ["a", "b"],
      ["1", "2"],
    ]);
  }
});
