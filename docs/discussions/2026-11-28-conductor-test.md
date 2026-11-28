# Conductor test run — discussion record

## Goal

Exercise the conductor end to end on a real two-wave manifest: integrator 1 carries wave 1 and is closed,
integrator 2 takes over wave 2, and finished lane windows are closed.

## Rulings

| # | date | question | ruling | replaces |
|---|---|---|---|---|
| Q1 | 2026-11-28 | What does the run build? | Two tiny functions: `add` (T1, wave 1) and `sum` using `add` (T2, wave 2). | — |

## Open questions

None.

## Wave table

| wave | ticket | depends on |
|---|---|---|
| 1 | T1 | — |
| 2 | T2 | T1 |

Ticket files: `docs/tickets/T1.md`, `docs/tickets/T2.md`.

## Approval

| date | decided by | content | source |
|---|---|---|---|
| 2026-11-28 | human | 核准票檔 T1、T2 與上方波次表（第 1 波 T1；第 2 波 T2，依賴 T1） | integrator session（「approve，可以」） |
