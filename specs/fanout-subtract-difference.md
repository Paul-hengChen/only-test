# Fan-out: subtract and difference（T8 → T9，兩個波次）
base: a1d7e32    integration branch: integ/subtract-difference
target: main
mailbox: ../only-test-lanes/_mailbox

**狀態：已結案 2026-12-28。兩個波次都完成，沒有其他波次。** 第 1 波：t8（T8，merge `91101be`）；Roll-up：t8 2 個 task、hop 4/14、review 退回 0 次、證據 2/2；CI lane 層 run 52213909166、整合層 run 52213988698 綠。第 2 波：t9（T9，merge `bcb9527`）；Roll-up：t9 2 個 task、hop 4/14、review 退回 0 次、證據 2/2；CI lane 層 run 52215442567、整合層 run 52215584831 綠。

範圍由人類指定（integrator prompt「fan-out docs/discussions/2026-12-28-subtract-difference.md」，2026-12-28，在調節器下開啟，無人值守模式：`unattendedAfterMinutes` 1、`prAutoMerge` true、`waveDoneAt` 預設 `merged`）。票面以討論紀錄的裁定 Q1–Q4 與票檔 `docs/tickets/T8.md`、`docs/tickets/T9.md` 為準，不重開；波次表在討論紀錄 *Approval* 核准（2026-12-28）。一張票一條 lane。每個波次各以一個 PR 合進 `main`；`integ/subtract-difference` 在第 1 波合併、刪除後，第 2 波自當時的 `main` 重開同名分支。本清單不發版。

## 派工前核對（整合者，2026-12-28）
- `main` = `origin/main` = `9f9f940`；`git worktree list` 只有 primary；`git status` 乾淨；`feat/t8-*`、`feat/t9-*`、`integ/subtract-difference` 本機與 `origin` 都不存在；沒有開著的 PR。
- primary 沒有 handoff；drift 檢查回報「task list exists but handoff state is missing」，與前幾份清單相同，屬預期，不 sync。
- `.current/.config.json`：`cutApprovalAutoTier` = `{ "manifest": true }`；`laneProtocolAddendum` = `docs/lane-protocol-addendum.md`（存在、已追蹤）；沒有 `knowledge`、`laneLaunchLimit`（預設 3）、`sisterRepos`。
- build = `npm run build`（沒有 tracked 產物）；全套 = `npm test`，在 `main` 上 86/86 綠；CI 在 `feat/**`、`integ/**`、`docs/**`、`main` push 與對 `main` 的 PR 觸發。
- 沒有共用生成物。兩條 lane 擁有的 `src/`、`test/` 檔全是新檔，沒有既有測試讀它們或比對它們的輸出，因此沒有「需要更新基準」的檔。
- `check-tickets.mjs`：2 個票檔、9 個情境、0 個問題。

## Lanes
| lane | 票 | branch | worktree | 擁有 | 禁止 | 範圍切線 | 相依 | 波次 | approval |
|---|---|---|---|---|---|---|---|---|---|
| t8 | T8 | feat/t8-subtract | ../only-test-lanes/t8 | `src/subtract.mjs`（新）、`test/subtract.test.mjs`（新）、`specs/t8-*.md`、`.current/t8/**`、`qa_reports/*T8*`、`qa_reports/*t8*`、`review_reports/*T8*`、`review_reports/*t8*` | `src/add.mjs`、`src/sum.mjs`、`src/multiply.mjs`、`src/product.mjs`、`src/greet.mjs`、`src/greet-all.mjs`、`src/default-name.json`、`src/table.mjs`、`src/csv.mjs`、`src/table-cli.mjs`、`src/difference.mjs`；`test/add.test.mjs`、`test/sum.test.mjs`、`test/multiply.test.mjs`、`test/product.test.mjs`、`test/smoke.test.mjs`、`test/greet.test.mjs`、`test/greet-all.test.mjs`、`test/table.test.mjs`、`test/csv.test.mjs`、`test/table-cli.test.mjs`、`test/difference.test.mjs`；`docs/discussions/**`、`docs/tickets/T9.md`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T8 的 S1–S4，具名 export `subtract`，照 `src/add.mjs` 的慣例、不改它。不做：`difference`（T9）；任何依賴或 `package.json` 變動 | 無 | 1 | — |
| t9 | T9 | feat/t9-difference | ../only-test-lanes/t9 | `src/difference.mjs`（新）、`test/difference.test.mjs`（新）、`specs/t9-*.md`、`.current/t9/**`、`qa_reports/*T9*`、`qa_reports/*t9*`、`review_reports/*T9*`、`review_reports/*t9*` | `src/add.mjs`、`src/sum.mjs`、`src/multiply.mjs`、`src/product.mjs`、`src/greet.mjs`、`src/greet-all.mjs`、`src/default-name.json`、`src/table.mjs`、`src/csv.mjs`、`src/table-cli.mjs`、`src/subtract.mjs`；`test/add.test.mjs`、`test/sum.test.mjs`、`test/multiply.test.mjs`、`test/product.test.mjs`、`test/smoke.test.mjs`、`test/greet.test.mjs`、`test/greet-all.test.mjs`、`test/table.test.mjs`、`test/csv.test.mjs`、`test/table-cli.test.mjs`、`test/subtract.test.mjs`；`docs/discussions/**`、`docs/tickets/T8.md`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T9 的 S1–S5，具名 export `difference`，用 `src/subtract.mjs` 的 `subtract`、不改它。不做：改 `subtract`；任何依賴或 `package.json` 變動 | t8 | 2 | — |

## 所有權重劃（相對於 lane-protocol 預設）
- 無重劃、無拆票。兩條 lane 的擁有欄互斥，都等於票的 allowed paths 加上該 lane 自己的記帳檔。
- 每條 lane 可以改自己的票檔，只限 lane-protocol §3 列的五個部分；別條 lane 的票檔列在禁止欄。

### 交給 lane 的 PM（寫進 cut）
- 兩條都是批次 lane，規則照 lane-protocol §3 *批次 lane*。`approval` 留空：cut 經整合者信箱預審 `close` 後走憲法 §3.1 manifest tier，稽核句寫 `cut-approved: manifest-tier (specs/fanout-subtract-difference.md, Decisions <核准該 cut 的 Decisions 列日期>)`。
- 一個 feature、一次 cut，寫在 `specs/<lane>-*.md`；每個 AC 都要有實作 task，不只 qa task。cut 預審的信件 `type: proposal`，`re:` 含 `cut`（例如 `re: cut t8`）。
- task id 用 `T-<票號>-NN`（例如 `T-T8-01`）；報告檔名帶票號或 lane 名。
- 禁止 `git commit --amend`；收工前確認證據檔沒有絕對路徑。

## 完成定義 → 票
| 完成定義條目 | 由哪張票讓它成立 | 同一波？ |
|---|---|---|
| `subtract(a, b)` 回傳 `a - b`；非數字以點名參數的 TypeError 拒絕，先檢查 `a`（T8 S1–S4） | t8（T8） | ✓（第 1 波） |
| `difference(list)` 用 `subtract` 由第一個元素依序減去其餘元素；單一元素原樣回傳、空清單回 0、非數字由 `subtract` 拒絕（T9 S1–S5） | t9（T9） | ✓（第 2 波） |
| 每波合併後全套 CI 綠 | 整合者（5b） | ✓ |

## 整合後（整合者自己的 commit／接線）
- 沒有接線票。不發版。
- 第 1 波 PR 合併後，整合者向調節器回報 wave-done；第 2 波由調節器開的下一個整合者以 `接手` 啟動。

## 合併順序
1. 第 1 波：`integ/subtract-difference` 自 `main` 開 ← `--no-ff` t8，merge 後跑 merge-invariants → build、CI、記帳、`finish`（`--shipped --base integ/subtract-difference`）→ PR、auto-merge。
2. 第 2 波：`integ/subtract-difference` 自當時的 `main` 重開 ← `--no-ff` t9 → 同上。

## Dispatch pins
- t8、t9：無 pin。

## Decisions
| 日期 | 裁決者 | 內容 | 出處 |
|---|---|---|---|
| 2026-12-28 | 人類 | 波次表：第 1 波 T8；第 2 波 T9，依賴 T8；票檔 T8、T9 與裁定 Q1–Q4 | `docs/discussions/2026-12-28-subtract-difference.md`（*Approval*），commit `6ac82bd` |
| 2026-12-28 | 整合者 | Stage 1：兩條 lane、兩個波次；擁有欄互斥，無重劃、無拆票、無共用生成物 | 本檔 |
| 2026-12-28 | 整合者 | 自動：只改順序或分組 — 票組與核准的波次表相同（2 張票），核准的 1 條相依都保留，每條 lane 的擁有檔都在其票的允許路徑內（`fanout.mjs waves` exit 0） | 本檔；`docs/discussions/2026-12-28-subtract-difference.md` |
| 2026-12-28 | 整合者 | 派工前核對：`base:` 由 `9f9f940`（不含本清單，lane 無法滿足 manifest tier 條件 (2)）改為帶著本清單的 `a1d7e32`；Lanes 表不變 | 本檔 |
| 2026-12-28 | 整合者 | t8 cut 預審 `close`（to-lane#1）：spec @ `91b269f`；`check --cut` exit 0（1 票、2 token、0 越界）；S1–S4 皆有實作 task（T-T8-02），qa T-T8-01 | t8 信箱 to-integrator#1、to-lane#1 |
| 2026-12-28 | 整合者 | t8 收工回報核對通過並 `close`（to-lane#2）：`feat/t8-subtract` @ `46d4681`；`fanout check --base a1d7e32` 13 檔、0 越界；證據 `review_reports/review_T-T8-01.md` 第 1 輪 APPROVED（covers T-T8-01、T-T8-02）；worktree 乾淨；無 pending-tickets；lane 層 CI run 52213909166 綠。裁判 recommended 一項（S1 唯一的例子結果為正，回傳絕對值的實作也能通過四個測試；實作本身正確）與 optional 一項（`NaN` 會被接受，與 `add` 相同，票面沒涵蓋）列在結案報告，不開票 | t8 信箱 to-integrator#2、to-lane#2；`review_reports/review_T-T8-01.md` |
| 2026-12-28 | 整合者 | 5b 第 1 波：`integ/subtract-difference` 以 `--no-ff` 合進 t8（merge `91101be`），零衝突、沒有需審的解衝突；merge-invariants PASS；build exit 0；`npm audit` 回 `ENOLOCK`（零依賴、沒有 lockfile）；整合層 CI run 52213988698 @ `91101be` 綠；視窗以 `lane-launch --close-finished` 關閉，`agc feature finish --shipped` 已跑 t8 | 本檔 |
| 2026-12-28 | 整合者 | 第 2 波接手：`handoff --check` exit 0（3 項 `MOVED`，第 1 波 PR 已合併）；沒有新的人類回覆；`validate`、T9 票檔檢查、build 皆通過；launcher 啟動 t9（base `2361430`）。t9 cut 預審 `close`（to-lane#1）：spec @ `9212d26`；`check --cut` exit 0（1 票、2 token、0 越界）；S1–S5 皆有實作 task（T-T9-02），qa T-T9-01 | t9 信箱 to-integrator#1、to-lane#1 |
| 2026-12-28 | 整合者 | t9 收工回報核對通過並 `close`（to-lane#2）：`feat/t9-difference` @ `12f053f`；`fanout check` 13 檔、0 越界；證據 `review_reports/review_T-T9-01.md` 第 1 輪 APPROVED（covers T-T9-01、T-T9-02）；worktree 乾淨；無 pending-tickets；lane 層 CI run 52215442567 綠。裁判 recommended 一項（沒有測試涵蓋 `[undefined]`）與 optional 一項（多元素例子都是三個元素、壞元素都在第二位）列在結案報告，不開票；現行實作都正確 | t9 信箱 to-integrator#2、to-lane#2；`review_reports/review_T-T9-01.md` |
| 2026-12-28 | 整合者 | 5b 第 2 波：`integ/subtract-difference` 以 `--no-ff` 合進 t9（merge `bcb9527`），零衝突、沒有需審的解衝突；merge-invariants PASS；build exit 0；`npm audit` 回 `ENOLOCK`（零依賴、沒有 lockfile）；整合層 CI run 52215584831 @ `bcb9527` 綠；視窗以 `lane-launch --close-finished` 關閉，`agc feature finish --shipped` 已跑 t9 | 本檔 |

## 接手步驟
（事實欄位由 `node scripts/fanout.mjs handoff` 產生；接手時先跑 `node scripts/fanout.mjs handoff --check <manifest>`。`<待填：…>` 由整合者填寫。）
### 核對 primary
- 目標分支：main @ 2361430
- 目標分支對 origin：一致
- git status：乾淨
- worktree：primary（main ← integ/subtract-difference @ 0934430）
- lane-status：primary（main ← integ/subtract-difference @ 0934430）unreadable
### 已結案
- 第 1 波：t8（T8，`subtract`）已經由該波的 PR 合進 `main`；lane 紀錄在 `.current/history/2026-12/t8/`。
- 第 2 波：t9（T9，`difference`）已合進 `integ/subtract-difference`（merge `bcb9527`），經本波的 PR 合進 `main`；lane 紀錄在 `.current/history/2026-12/t9/`。
- T8、T9 都是 `done`；沒有停下的票，沒有未配號的新發現，沒有代理裁決。本清單沒有其他波次。
### 待人類決定
- 本次執行沒有把任何 PR 當成人類的回答。
- 裁判的建議，都不擋合併、沒有開票，要不要開票由人類決定：T8 的 S1 唯一的例子結果為正，回傳絕對值的實作也能通過四個測試；`subtract` 接受 `NaN`，與 `add` 相同，票面沒涵蓋；T9 沒有測試涵蓋 `[undefined]`，把空清單的提前回傳換成解構預設值的實作能通過五個測試卻對 `[undefined]` 回 0；T9 多元素的例子都是三個元素、壞元素都在第二位。現行實作在這些情況都正確。
- `src/add.mjs` 帶 JSDoc 區塊，`src/subtract.mjs`、`src/difference.mjs` 依註解規則不加註解，兩者不一致，是否統一。
- `CLAUDE.md`、`AGENTS.md`、`.antigravityrules` 的 agc 版本戳記是 5.0.0，舊於安裝版，是否要更新。
### 進行中的背景工作
無
