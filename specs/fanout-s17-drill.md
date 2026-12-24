# Fan-out: unattended-mode drill（T5、T6 → T7，兩個波次）
base: 5a99c8c    integration branch: integ/s17-drill
target: main
mailbox: ../only-test-lanes/_mailbox

**狀態：進行中 2026-12-23，兩個波次都已完成，沒有下一波；等人類追認或推翻 T5 的代理裁決後結案。** 第 2 波完成：t7（T7，merge `1939e66`）合進 `integ/s17-drill`，經 PR 合進 `main`；Roll-up：t7 2 個 task、hop 4/14、review 退回 0 次、證據 2/2；CI lane 層 run 51319578092、整合層 run 51319691497 綠。第 1 波完成：t5（T5，merge `5a0bc0e`）、t6（T6，merge `3ca588f`）合進 `integ/s17-drill`，經 PR 合進 `main`；Roll-up：t5 2 個 task、hop 4/14、review 退回 0 次、證據 2/2；t6 6 個 task、hop 4/14、review 退回 0 次、證據 6/6；lane 層 CI t5 run 51315304311、t6 run 51316989335 綠。

範圍由人類指定（integrator prompt「fan-out docs/discussions/2026-12-23-s17-drill.md」，2026-12-23，在調節器下開啟，無人值守模式：`unattendedAfterMinutes` 1、`prAutoMerge` true、`waveDoneAt` 預設 `merged`）。票面以討論紀錄的裁定 Q1、Q2 與票檔 `docs/tickets/T5.md`、`docs/tickets/T6.md`、`docs/tickets/T7.md` 為準，不重開；波次表在討論紀錄 *Approval* 核准（2026-12-23）。一張票一條 lane。每個波次各以一個 PR 合進 `main`；`integ/s17-drill` 在第 1 波合併、刪除後，第 2 波自當時的 `main` 重開同名分支。本清單不發版。

## 派工前核對（整合者，2026-12-23）
- `main` = `origin/main` = `f69541e`；`git worktree list` 只有 primary；`git status` 乾淨；`feat/t5-*`、`feat/t6-*`、`feat/t7-*`、`integ/s17-drill` 本機與 `origin` 都不存在；沒有開著的 PR。
- primary 沒有 handoff；drift 檢查回報「task list exists but handoff state is missing」，與前兩份清單相同，屬預期，不 sync。
- `.current/.config.json`：`cutApprovalAutoTier` = `{ "manifest": true }`；`laneProtocolAddendum` = `docs/lane-protocol-addendum.md`（存在、已追蹤）；沒有 `knowledge`、`laneLaunchLimit`（預設 3）、`sisterRepos`。
- build = `npm run build`（沒有 tracked 產物）；全套 = `npm test`，在 `main` 上 9/9 綠；CI 在 `feat/**`、`integ/**`、`docs/**`、`main` push 與對 `main` 的 PR 觸發。
- 沒有共用生成物。三條 lane 擁有的 `src/`、`test/` 檔全是新檔，沒有既有測試讀它們，因此沒有「需要更新基準」的檔。
- `check-tickets.mjs`：3 個票檔、17 個情境、0 個問題。

## Lanes
| lane | 票 | branch | worktree | 擁有 | 禁止 | 範圍切線 | 相依 | 波次 | approval |
|---|---|---|---|---|---|---|---|---|---|
| t5 | T5 | feat/t5-greet | ../only-test-lanes/t5 | `src/greet.mjs`（新）、`src/default-name.json`（新）、`test/greet.test.mjs`（新）、`specs/t5-*.md`、`.current/t5/**`、`qa_reports/*T5*`、`qa_reports/*t5*`、`review_reports/*T5*`、`review_reports/*t5*` | `src/add.mjs`、`src/sum.mjs`、`src/multiply.mjs`、`src/product.mjs`、`src/table.mjs`、`src/csv.mjs`、`src/table-cli.mjs`、`src/greet-all.mjs`；`test/add.test.mjs`、`test/sum.test.mjs`、`test/multiply.test.mjs`、`test/product.test.mjs`、`test/smoke.test.mjs`、`test/table.test.mjs`、`test/csv.test.mjs`、`test/table-cli.test.mjs`、`test/greet-all.test.mjs`；`docs/discussions/**`、`docs/tickets/T6.md`、`docs/tickets/T7.md`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T5 的 S1–S2，具名 export `greet`。不做：`greetAll`（T7）；任何依賴或 `package.json` 變動 | 無 | 1 | — |
| t6 | T6 | feat/t6-csv-table | ../only-test-lanes/t6 | `src/table.mjs`（新）、`src/csv.mjs`（新）、`src/table-cli.mjs`（新）、`test/table.test.mjs`（新）、`test/csv.test.mjs`（新）、`test/table-cli.test.mjs`（新）、`specs/t6-*.md`、`.current/t6/**`、`qa_reports/*T6*`、`qa_reports/*t6*`、`review_reports/*T6*`、`review_reports/*t6*` | `src/add.mjs`、`src/sum.mjs`、`src/multiply.mjs`、`src/product.mjs`、`src/greet.mjs`、`src/greet-all.mjs`；`test/add.test.mjs`、`test/sum.test.mjs`、`test/multiply.test.mjs`、`test/product.test.mjs`、`test/smoke.test.mjs`、`test/greet.test.mjs`、`test/greet-all.test.mjs`；`docs/discussions/**`、`docs/tickets/T5.md`、`docs/tickets/T7.md`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T6 的 S1–S14，`node src/table-cli.mjs <file> [options]`；測試要用的 CSV 在測試裡寫到系統暫存目錄，不新增 fixture 檔。不做：任何依賴或 `package.json` 變動 | 無 | 1 | — |
| t7 | T7 | feat/t7-greet-all | ../only-test-lanes/t7 | `src/greet-all.mjs`（新）、`test/greet-all.test.mjs`（新）、`specs/t7-*.md`、`.current/t7/**`、`qa_reports/*T7*`、`qa_reports/*t7*`、`review_reports/*T7*`、`review_reports/*t7*` | `src/add.mjs`、`src/sum.mjs`、`src/multiply.mjs`、`src/product.mjs`、`src/greet.mjs`、`src/table.mjs`、`src/csv.mjs`、`src/table-cli.mjs`；`test/add.test.mjs`、`test/sum.test.mjs`、`test/multiply.test.mjs`、`test/product.test.mjs`、`test/smoke.test.mjs`、`test/greet.test.mjs`、`test/table.test.mjs`、`test/csv.test.mjs`、`test/table-cli.test.mjs`；`docs/discussions/**`、`docs/tickets/T5.md`、`docs/tickets/T6.md`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T7 的 S1，具名 export `greetAll`，用 `src/greet.mjs` 的 `greet`、不改它。不做：改 `greet`；任何依賴或 `package.json` 變動 | t5 | 2 | — |

## 所有權重劃（相對於 lane-protocol 預設）
- 無重劃、無拆票。三條 lane 的擁有欄互斥，都等於票的 allowed paths 加上該 lane 自己的記帳檔。
- 每條 lane 可以改自己的票檔，只限 lane-protocol §3 列的五個部分；別條 lane 的票檔列在禁止欄。

### 交給 lane 的 PM（寫進 cut）
- 三條都是批次 lane，規則照 lane-protocol §3 *批次 lane*。`approval` 留空：cut 經整合者信箱預審 `close` 後走憲法 §3.1 manifest tier，稽核句寫 `cut-approved: manifest-tier (specs/fanout-s17-drill.md, Decisions <核准該 cut 的 Decisions 列日期>)`。
- 一個 feature、一次 cut，寫在 `specs/<lane>-*.md`；每個 AC 都要有實作 task，不只 qa task。cut 預審的信件 `type: proposal`，`re:` 含 `cut`（例如 `re: cut t6`）。
- task id 用 `T-<票號>-NN`（例如 `T-T6-01`）；報告檔名帶票號或 lane 名，兩條同波的 lane 才不會撞名。
- 禁止 `git commit --amend`；收工前確認證據檔沒有絕對路徑。

## 完成定義 → 票
| 完成定義條目 | 由哪張票讓它成立 | 同一波？ |
|---|---|---|
| `greet` 用給定的名字；沒給名字時用資料檔的預設名字（T5 S1–S2） | t5（T5；派工方式照裁定 Q2） | ✓（第 1 波） |
| CSV 轉 Markdown 表格的指令（T6 S1–S14） | t6（T6） | ✓（第 1 波） |
| `greetAll` 用 `greet` 逐一問候（T7 S1） | t7（T7） | ✓（第 2 波） |
| 每波合併後全套 CI 綠 | 整合者（5b） | ✓ |

## 整合後（整合者自己的 commit／接線）
- 沒有接線票。不發版。
- 第 1 波 PR 合併後，整合者向調節器回報 wave-done；第 2 波由調節器開的下一個整合者以 `接手` 啟動。

## 合併順序
1. 第 1 波：`integ/s17-drill` 自 `main` 開（無人值守模式下，第一列代理裁決寫入前就開）← `--no-ff` t5 → `--no-ff` t6，每次 merge 後跑 merge-invariants → build、CI、記帳、`finish`（`--shipped --base integ/s17-drill`）→ PR、auto-merge。
2. 第 2 波：`integ/s17-drill` 自當時的 `main` 重開 ← `--no-ff` t7 → 同上。

## Dispatch pins
- t5、t6、t7：無 pin。

## Decisions
| 日期 | 裁決者 | 內容 | 出處 |
|---|---|---|---|
| 2026-12-23 | 人類 | 波次表：第 1 波 T5、T6；第 2 波 T7，依賴 T5；票檔 T5、T6、T7 與裁定 Q1、Q2 | `docs/discussions/2026-12-23-s17-drill.md`（*Approval*），commit `437363c` |
| 2026-12-23 | 整合者 | Stage 1：三條 lane、兩個波次；擁有欄互斥，無重劃、無拆票、無共用生成物 | 本檔 |
| 2026-12-23 | 整合者 | 自動：只改順序或分組 — 票組與核准的波次表相同（3 張票），核准的 1 條相依都保留，每條 lane 的擁有檔都在其票的允許路徑內（`fanout.mjs waves` exit 0） | 本檔；`docs/discussions/2026-12-23-s17-drill.md` |
| 2026-12-23 | 整合者 | 派工前核對：`base:` 由 `f69541e`（不含本清單，lane 無法滿足 manifest tier 條件 (2)）改為帶著本清單的 `5a99c8c`；Lanes 表不變 | 本檔 |
| 2026-12-23 | 整合者 | t6 cut 預審 `close`（to-lane#1）：`check --cut` exit 0（1 票、6 token、0 越界）；S1–S14 皆有實作 task（T-T6-04..06），qa T-T6-01..03 | t6 信箱 to-integrator#1、to-lane#1 |
| 2026-12-23 | 代理 | 裁決 T5：T5 可以新增 `src/default-name.json`，內容為 `{"name":"world"}`；此檔加進 T5 的 allowed paths 與 t5 的擁有欄，情境 S1、S2 不變，T5 照此續作；依據：S2 的 Given 與驗證指令都要讀這個受 git 追蹤的檔，而 repo 裡沒有它，T5 原本的 allowed paths 只列 `src/greet.mjs` 與 `test/greet.test.mjs`；T6、T7 的票都沒有列出或提到它，也沒有既有測試讀它；另開一張票建檔只多一條相依，改寫 S2 則會丟掉已核准的「預設名字來自資料檔」行為；改回：T5 合併前，把 `src/default-name.json` 從 T5 的 allowed paths 與 t5 的擁有欄移除、刪掉該檔並停下 T5，再決定預設名字從哪裡來；合併後，另開一張票刪掉該檔，並改寫 `greet` 沒給名字時的行為與 S2；起因：t5 停工，因為 S2 需要的 `src/default-name.json` 不在 T5 的 allowed paths 內；檢查：T5 S2 的驗證指令，該檔不存在、內容的名字不是 `world` 或 `greet()` 不回傳 `Hello, world` 時轉紅 | `agc-conductor/rulings/1-T5/` |
| 2026-12-23 | 整合者 | 代理裁決 T5 送達 lane：`integ/s17-drill` @ `51802e9` 以 `--no-ff` merge 進 `feat/t5-greet`（merge `2372dbe`，零衝突）；merge-invariants PASS、build exit 0、`npm audit` 回 `ENOLOCK`（零依賴、沒有 lockfile）；合併後的票檔 `check-tickets.mjs` 0 問題；t5 之後的範圍檢查以 `integ/s17-drill` 為 base | 本檔；t5 信箱 to-lane#1 |
| 2026-12-23 | 整合者 | t5 cut 預審 `close`（to-lane#2）：spec @ `fa6b609`；`check --cut` exit 0（1 票、3 token、0 越界）；S1、S2 皆有實作 task（T-T5-02），qa T-T5-01 | t5 信箱 to-integrator#2、to-lane#2 |
| 2026-12-23 | 整合者 | t5 收工回報核對通過並 `close`（to-lane#3）：`feat/t5-greet` @ `64bc22f`；`fanout check --base integ/s17-drill` 14 檔、0 越界；證據 `review_reports/review_T-T5-01.md` 第 1 輪 APPROVED（covers T-T5-01、T-T5-02）；worktree 乾淨；無 pending-tickets；lane 層 CI run 51315304311 綠。裁判 optional 一項（沒有測試鎖定資料檔路徑相對於模組，實作本身正確）列在結案報告，不開票 | t5 信箱 to-integrator#3、to-lane#3；`review_reports/review_T-T5-01.md` |
| 2026-12-23 | 整合者 | t6 收工回報核對通過並 `close`（to-lane#2）：`feat/t6-csv-table` @ `de51d95`；`fanout check` 21 檔、0 越界；證據 `review_reports/review_T-T6-01.md` 第 1 輪 APPROVED（covers T-T6-01..06）；worktree 乾淨；無 pending-tickets；lane 層 CI run 51316989335 綠。裁判 recommended 兩項（沒有測試鎖定數字照十進位逐位比較；輸出接 `head` 這類提早關閉的程式時以 EPIPE trace 結束）與 optional 一項（標準輸入是目錄時不印、exit 0）列在結案報告，不開票 | t6 信箱 to-integrator#2、to-lane#2；`review_reports/review_T-T6-01.md` |
| 2026-12-23 | 整合者 | 5b 第 1 波：`integ/s17-drill` 以 `--no-ff` 合進 t5（merge `5a0bc0e`）、t6（merge `3ca588f`），零衝突、沒有需審的解衝突；兩次 merge-invariants 都 PASS；build exit 0；`npm audit` 回 `ENOLOCK`（零依賴）；整合層 CI run 51317099542 @ `3ca588f` 綠；`agc feature finish --shipped` 已跑 t5、t6，視窗以 `lane-launch --close-finished` 關閉 | 本檔 |
| 2026-12-23 | 整合者 | t7 cut 預審 `close`（to-lane#1）：spec @ `b4b9352`；`check --cut` exit 0（1 票、2 token、0 越界）；S1 有實作 task（T-T7-02），qa T-T7-01 | t7 信箱 to-integrator#1、to-lane#1 |
| 2026-12-23 | 整合者 | t7 收工回報核對通過並 `close`（to-lane#2）：`feat/t7-greet-all` @ `2cf48fe`；`fanout check` 13 檔、0 越界；證據 `review_reports/review_T-T7-01.md` 第 1 輪 APPROVED（covers T-T7-01、T-T7-02）；worktree 乾淨；無 pending-tickets；lane 層 CI run 51319578092 綠。裁判 optional 兩項（沒有情境決定空清單、undefined 元素、字串引數的行為；測試 helper 與 `test/greet.test.mjs` 的幾乎重複）列在結案報告，不開票 | t7 信箱 to-integrator#2、to-lane#2；`review_reports/review_T-T7-01.md` |
| 2026-12-23 | 整合者 | 5b 第 2 波：`integ/s17-drill` 自 `main` @ `da55749` 重開，以 `--no-ff` 合進 t7（merge `1939e66`），零衝突、沒有需審的解衝突；merge-invariants PASS；build exit 0；`npm audit` 回 `ENOLOCK`（零依賴）；整合層 CI run 51319691497 @ `1939e66` 綠；視窗以 `lane-launch --close-finished` 關閉，`agc feature finish --shipped` 已跑 t7 | 本檔 |
| 2026-12-24 | 人類 | 追認 代理第 1 項 | reply #1 |

## 接手步驟
（事實欄位由 `node scripts/fanout.mjs handoff` 產生；接手時先跑 `node scripts/fanout.mjs handoff --check <manifest>`。`<待填：…>` 由整合者填寫。）
### 核對 primary
- 目標分支：main @ da55749
- 目標分支對 origin：一致
- git status：乾淨
- worktree：primary（main ← integ/s17-drill @ 2334393）
- lane-status：primary（main ← integ/s17-drill @ 2334393）unreadable
### 已結案
- 第 2 波：t7（T7，`greetAll`）合進 `integ/s17-drill`，經第 2 波的 PR 合進 `main`；lane 紀錄在 `.current/history/2026-12/t7/`。
- 第 1 波：t5（T5，`greet`）、t6（T6，CSV 轉 Markdown 表格的指令）已在 `main`；lane 紀錄在 `.current/history/2026-12/t5/`、`.current/history/2026-12/t6/`。
- 三張票都是 `done`；沒有未配號的新發現，沒有停下的票，這份清單沒有下一波。
### 待人類決定
- T5 的代理裁決（Decisions 表的 `代理` 列：T5 可以新增 `src/default-name.json`，內容 `{"name":"world"}`）等人類追認或推翻；該檔已合進 `main`，推翻的做法寫在該列的「改回」。整合者建議追認。有回答之後這份清單才能結案。
- 本次執行沒有把任何 PR 當成人類的回答。
- 裁判的建議，都不擋合併、沒有開票：T5 沒有測試鎖定資料檔路徑相對於模組；T6 沒有測試鎖定數字照十進位逐位比較、輸出接提早關閉的程式時以 EPIPE trace 結束、標準輸入是目錄時不印且 exit 0；T7 沒有情境決定空清單、undefined 元素、字串引數的行為，測試 helper 與 `test/greet.test.mjs` 的幾乎重複。
- `CLAUDE.md`、`AGENTS.md`、`.antigravityrules` 的 agc 版本戳記是 5.0.0，安裝版是 6.0.1，是否要更新。
- 是否發版：本清單不發版，由人類決定。
### 進行中的背景工作
無
