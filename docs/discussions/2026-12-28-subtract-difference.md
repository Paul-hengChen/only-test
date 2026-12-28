# subtract and difference — discussion record

## Goal

Add two small functions: `subtract(a, b)` (wave 1) and `difference(list)`, built on `subtract` (wave 2). One ticket each, each with its tests.

## Source

A request the human typed in this session; no source document, no tracker item, no design source. The code and its tests are the source for current behaviour.

## Rulings

| # | date | question | ruling | replaces |
|---|---|---|---|---|
| Q1 | 2026-12-28 | Does `subtract` follow the convention of `add`? | Yes. It returns `a - b`; a non-number is refused with a TypeError whose message names the bad parameter, `a` checked before `b`. | — |
| Q2 | 2026-12-28 | Is `difference` the first element minus each later element in order? | Yes. `difference([a, b, c])` = `subtract(subtract(a, b), c)`; a single-element list returns that element; a non-number at any position, a sole element included, raises the TypeError of `subtract` itself. | — |
| Q3 | 2026-12-28 | Does `difference([])` return 0? | Yes, as `sum([])` is 0, so callers never special-case an empty list. | — |
| Q4 | 2026-12-28 | Ticket ids, priority and files? | T8 = `subtract`, wave 1, P2, `src/subtract.mjs` and `test/subtract.test.mjs`. T9 = `difference`, wave 2, P2, depends on T8, `src/difference.mjs` and `test/difference.test.mjs`. | — |

## Open questions

None.

## Wave table

| wave | ticket | depends on |
|---|---|---|
| 1 | T8 | — |
| 2 | T9 | T8 |

Ticket files: `docs/tickets/T8.md`, `docs/tickets/T9.md`.

## Review

2026-12-28, independent ticket review by subagent: `close`, 0 challenges. One non-blocking note left open for the human: no scenario of T9 covers a non-number as the first or the last element of a longer list.

## Approval

| date | decided by | content | source |
|---|---|---|---|
| 2026-12-28 | human | 核准票檔 T8、T9 與上方波次表（第 1 波 T8；第 2 波 T9，依賴 T8）；確認裁定 Q1–Q4 為其裁定。審票的非阻擋建議未採用，T9 情境不增加 | 本次 spec-workshop 對話（「核准」） |
