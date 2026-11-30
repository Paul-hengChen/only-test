# Conductor S9 re-run — discussion record

## Goal

Re-run the conductor end to end on a real two-wave manifest after the window-close fixes: integrator 1 carries
wave 1 and its window is closed, integrator 2 takes over wave 2, and finished lane windows are closed.

## Rulings

| # | date | question | ruling | replaces |
|---|---|---|---|---|
| Q1 | 2026-11-30 | What does the run build? | Two tiny functions: `multiply` (T3, wave 1) and `product` using `multiply` (T4, wave 2). | — |

## Open questions

None.

## Wave table

| wave | ticket | depends on |
|---|---|---|
| 1 | T3 | — |
| 2 | T4 | T3 |

Ticket files: `docs/tickets/T3.md`, `docs/tickets/T4.md`.

## Approval

| date | decided by | content | source |
|---|---|---|---|
| 2026-11-30 | human | 核准票檔 T3、T4 與上方波次表（第 1 波 T3；第 2 波 T4，依賴 T3） | e466 lane coordinator session（「核准」） |
