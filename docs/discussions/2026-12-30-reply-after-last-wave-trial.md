# Reply after the last wave, trial run — discussion record

## Goal

Give a trial run something to answer after its last wave. The run builds one tiny function, `double(n)`, and its ticket keeps four checks that only a person makes. After the last wave a program outside agc passes the person's results back with `agc conductor reply`. The function itself does not matter.

## Source

A scope draft the human wrote and carried here, in four parts (background, current state, to do, not to do): repository `agent-governance-mcp`, `docs/drafts/2026-12-30-e737-real-window-trial/A-scope-for-spec-workshop.md`, a file that git does not track there. The rulings below carry its content. No tracker item, no design source. The contract behind it is `docs/bridge-contract.md` of the same repository, *Answering from your program* and *After the last wave*.

## Rulings

| # | date | question | ruling | replaces |
|---|---|---|---|---|
| R1 | 2026-12-30 | What does the run build? | One ticket, T10, P2: `double(n)`, a named export of `src/double.mjs`, returns `n * 2`; a non-number is refused with a TypeError that names `n`, as `subtract` does. New files `src/double.mjs` and `test/double.test.mjs`; no existing file changes. | — |
| R2 | 2026-12-30 | Which scenarios? | Six. S1 (`double(21)` returns 42) and S2 (`double("21")` is refused) by automated test. S3 (`double(21)` prints `42`), S4 (`double(-2)` prints `-4`), S5 (`double(0.5)` prints `1`) and S6 (the message for `double("x")` names `n`) by a person, each with one `node -e` command on the merged `main`. The verification line holds the whole command and the output to look for. | — |
| R3 | 2026-12-30 | May S3 to S6 be checked in another way? | No. A person checks them. They do not become a `command` or an automated test, and no agent replaces them with a simulated check. Reason: the trial needs checks that still wait for a person after the last wave. | — |
| R4 | 2026-12-30 | How is the work divided? | One wave, one lane, one ticket. | — |
| R5 | 2026-12-30 | Which settings change? | The commit of this record adds `"conductorEvents": true` and `"conductorAnswers": true` to `.current/.config.json`; no other key changes. The human ordered this write in the scope draft. | — |
| R6 | 2026-12-30 | How does this session end? | After the approval and the merge of its pull request it runs `precheck`, reports the result and stops. It gives no start command and starts nothing: another window starts the run with `agc conductor start`. | — |
| Q1 | 2026-12-30 | Is the text of the error message fixed? | Yes: ``double: parameter `n` must be a number``, in S2 and in S6. | — |
| Q2 | 2026-12-30 | Are `NaN` and `Infinity` accepted, as in `subtract`, with no check and no scenario? | Yes. The ticket says that they are not checked. | — |
| Q3 | 2026-12-30 | Which commands does the person run for S3 to S6? | The four `node -e` commands in the ticket; the one for S6 catches the error and prints only its message. | — |

## Open questions

None.

## Wave table

| wave | ticket | depends on |
|---|---|---|
| 1 | T10 | — |

Ticket file: `docs/tickets/T10.md`.

## Cases without a scenario

T10: a fresh subagent that read only the ticket listed 2 cases. Both were answered inside the existing scenarios, so the ticket keeps its six (R2):

- A non-number that is not a string (a missing argument, `null`, a boolean, a BigInt, an array): one `And` line in S2.
- Zero, which a check for a falsy value would refuse: one `And` line in S1.

## Review

2026-12-30, independent ticket review by subagent: `close`, 1 challenge, advice only: the scope draft cited under *Source* is not tracked by git. Closed as fixed: *Source* says so now.

## Approval

| date | decided by | content | source |
|---|---|---|---|
| 2026-12-30 | human | 核准票檔 T10（含 S1 的 `double(0)` 與 S2 的其他非數字輸入）與上方波次表（第 1 波 T10）；確認裁定 Q1–Q3、R1–R6 為其裁定，包括 R5 的設定變更 | 本次 spec-workshop 對話（「核准，裁定 Q1–Q3 和 R1–R6 都是我的」） |
