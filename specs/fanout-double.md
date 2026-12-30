# Fan-out: double（T10，一個波次）
base: 0ca552d    integration branch: integ/double
target: main
mailbox: ../only-test-lanes/_mailbox

**狀態：已結案 2026-12-30。第 1 波完成（t10）；T10 的 S3–S6 已由人驗收通過（reply #1–#4），票的 `status` 為 `done`。** 沒有其他波次。Roll-up：t10 2 個 task、hop 4/14、review 退回 0 次、證據 2/2；CI lane 層 run 52686042305、整合層 run 52686115121 綠。

範圍由人類指定（integrator prompt「fan-out docs/discussions/2026-12-30-reply-after-last-wave-trial.md」，2026-12-30，在調節器下開啟，無人值守模式：`unattendedAfterMinutes` 1、`prAutoMerge` true、`waveDoneAt` 預設 `merged`）。票面以討論紀錄的裁定 R1–R6、Q1–Q3 與票檔 `docs/tickets/T10.md` 為準，不重開；波次表在討論紀錄 *Approval* 核准（2026-12-30）。一張票一條 lane，以一個 PR 合進 `main`。本清單不發版。

## 派工前核對（整合者，2026-12-30）
- `main` = `origin/main` = `64b57ca`；`git worktree list` 只有 primary；`git status` 乾淨；`feat/t10-*`、`integ/double` 本機與 `origin` 原本都不存在；沒有開著的 PR。
- primary 沒有 handoff；drift 檢查回報「task list exists but handoff state is missing」，與前幾份清單相同，屬預期，不 sync。
- `.current/.config.json`：`cutApprovalAutoTier` = `{ "manifest": true }`；`laneProtocolAddendum` = `docs/lane-protocol-addendum.md`（存在、已追蹤）；沒有 `knowledge`、`laneLaunchLimit`、`sisterRepos`。
- build = `npm run build`（沒有 tracked 產物）；全套 = `npm test`，在 `main` 上 95/95 綠；CI 在 `feat/**`、`integ/**`、`docs/**`、`main` push 與對 `main` 的 PR 觸發。
- 沒有共用生成物。lane 擁有的 `src/`、`test/` 檔全是新檔，沒有既有測試讀它們或比對它們的輸出，因此沒有「需要更新基準」的檔。
- `check-tickets.mjs`：1 個票檔、6 個情境、0 個問題。

## Lanes
| lane | 票 | branch | worktree | 擁有 | 禁止 | 範圍切線 | 相依 | 波次 | approval |
|---|---|---|---|---|---|---|---|---|---|
| t10 | T10 | feat/t10-double | ../only-test-lanes/t10 | `src/double.mjs`（新）、`test/double.test.mjs`（新）、`specs/t10-*.md`、`.current/t10/**`、`qa_reports/*T10*`、`qa_reports/*t10*`、`review_reports/*T10*`、`review_reports/*t10*` | `src/add.mjs`、`src/csv.mjs`、`src/default-name.json`、`src/difference.mjs`、`src/greet-all.mjs`、`src/greet.mjs`、`src/multiply.mjs`、`src/product.mjs`、`src/subtract.mjs`、`src/sum.mjs`、`src/table-cli.mjs`、`src/table.mjs`；`test/add.test.mjs`、`test/csv.test.mjs`、`test/difference.test.mjs`、`test/greet-all.test.mjs`、`test/greet.test.mjs`、`test/multiply.test.mjs`、`test/product.test.mjs`、`test/smoke.test.mjs`、`test/subtract.test.mjs`、`test/sum.test.mjs`、`test/table-cli.test.mjs`、`test/table.test.mjs`；`docs/discussions/**`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T10 的 S1、S2（自動測試）與具名 export `double`，照 `src/subtract.mjs` 的慣例、不改它。不做：S3–S6 的驗收，由人在合併後的 `main` 上做，不改成 `command` 或自動測試，也不由 agent 模擬；任何依賴或 `package.json` 變動 | 無 | 1 | — |

## 所有權重劃（相對於 lane-protocol 預設）
- 無重劃、無拆票。擁有欄等於票的 allowed paths 加上該 lane 自己的記帳檔。
- lane 可以改自己的票檔，只限 lane-protocol §3 列的五個部分。

### 交給 lane 的 PM（寫進 cut）
- 這是批次 lane，規則照 lane-protocol §3 *批次 lane*。`approval` 留空：cut 經整合者信箱預審 `close` 後走憲法 §3.1 manifest tier，稽核句寫 `cut-approved: manifest-tier (specs/fanout-double.md, Decisions <核准該 cut 的 Decisions 列日期>)`。
- 一個 feature、一次 cut，寫在 `specs/t10-*.md`；S1、S2 都要有實作 task，不只 qa task。S3–S6 在 cut 裡列為「由人在合併後驗收」，不開 task。cut 預審的信件 `type: proposal`，`re:` 含 `cut`（例如 `re: cut t10`）。
- code-reviewer PASS 之後，票的 `status` 是 `stopped — awaiting manual verification`，不是 `done`。
- task id 用 `T-T10-NN`（例如 `T-T10-01`）；報告檔名帶票號或 lane 名。
- 禁止 `git commit --amend`；收工前確認證據檔沒有絕對路徑。

## 完成定義 → 票
| 完成定義條目 | 由哪張票讓它成立 | 同一波？ |
|---|---|---|
| `double(n)` 回傳 `n * 2`（含 `double(0)`）；非數字以固定訊息的 TypeError 拒絕（T10 S1、S2） | t10（T10） | ✓（第 1 波） |
| 四個由人執行的 `node -e` 指令印出預期結果（T10 S3–S6） | t10（T10）提供函式；人在合併後的 `main` 上驗收 | 程式 ✓（第 1 波）；驗收在合併之後 |
| 合併後全套 CI 綠 | 整合者（5b） | ✓ |

## 整合後（整合者自己的 commit／接線）
- 沒有接線票。不發版。
- 第 1 波 PR 合併後，整合者向調節器回報 wave-done。T10 停在 `stopped — awaiting manual verification`，等人驗收 S3–S6；在那之前本清單不結案。

## 合併順序
1. 第 1 波：`integ/double` 自 `main` 開 ← `--no-ff` t10，merge 後跑 merge-invariants → build、CI、記帳、`finish`（`--shipped --base integ/double`）→ PR、auto-merge。

## Dispatch pins
- t10：無 pin。

## Decisions
| 日期 | 裁決者 | 內容 | 出處 |
|---|---|---|---|
| 2026-12-30 | 人類 | 波次表：第 1 波 T10；票檔 T10 與裁定 R1–R6、Q1–Q3，其中 R3：S3–S6 只由人驗收，agent 不得以模擬代替 | `docs/discussions/2026-12-30-reply-after-last-wave-trial.md`（*Approval*），commit `fd4a39d` |
| 2026-12-30 | 整合者 | Stage 1：一條 lane、一個波次；無重劃、無拆票、無共用生成物 | 本檔 |
| 2026-12-30 | 整合者 | 自動：只改順序或分組 — 票組與核准的波次表相同（1 張票），核准的 0 條相依都保留，每條 lane 的擁有檔都在其票的允許路徑內（`fanout.mjs waves` exit 0） | 本檔；`docs/discussions/2026-12-30-reply-after-last-wave-trial.md` |
| 2026-12-30 | 整合者 | 派工前核對：`base:` 由 `64b57ca`（不含本清單，lane 無法滿足 manifest tier 條件 (2)）改為帶著本清單的 `0ca552d`；Lanes 表不變 | 本檔 |
| 2026-12-30 | 整合者 | t10 cut 預審 `close`（to-lane#1）：spec @ `3e46ad7`；`check --cut` exit 0（1 票、2 token、0 越界）；S1、S2 皆有實作 task（T-T10-02），qa T-T10-01；S3–S6 由人在合併後驗收，不開 task | t10 信箱 to-integrator#1、to-lane#1 |
| 2026-12-30 | 整合者 | t10 收工回報核對通過並 `close`（to-lane#2）：`feat/t10-double` @ `470a52e`；`fanout check --base 0ca552d` 13 檔、0 越界；`review_T-T10-01.md`（在 commit `470a52e`）第 1 輪 APPROVED（covers T-T10-01、T-T10-02），無意見；worktree 乾淨；無 pending-tickets；lane 層 CI run 52686042305 綠 | t10 信箱 to-integrator#2、to-lane#2；commit `470a52e` |
| 2026-12-30 | 整合者 | 5b 第 1 波：t10 只剩要由人驗收的 S3–S6，依無人值守模式先合併，票的 `status` 不變，依裁定 R3 不派模擬驗收；`integ/double` 以 `--no-ff` 合進 t10（merge `fbb4ae3`），零衝突、沒有需審的解衝突；merge-invariants PASS；build exit 0；`npm audit` 回 `ENOLOCK`（零依賴、沒有 lockfile）；整合層 CI run 52686115121 @ `fbb4ae3` 綠；視窗以 `lane-launch --close-finished` 關閉，`agc feature finish --shipped` 已跑 t10 | 本檔 |
| 2026-12-30 | 人類 | 部分驗收 T10 S3：驗收通過 | reply #1，外部程式 |
| 2026-12-30 | 人類 | 部分驗收 T10 S4：驗收通過 | reply #2，外部程式 |
| 2026-12-30 | 人類 | 部分驗收 T10 S5：驗收通過 | reply #3，外部程式 |
| 2026-12-30 | 人類 | 驗收 T10：驗收通過 | reply #4，外部程式 |

## 接手步驟
（事實欄位由 `node scripts/fanout.mjs handoff` 產生；接手時先跑 `node scripts/fanout.mjs handoff --check <manifest>`。`<待填：…>` 由整合者填寫。）
### 核對 primary
- 目標分支：main @ 1e259cd
- 目標分支對 origin：一致
- git status：乾淨
- worktree：primary（main ← integ/double @ f2ec893）
- lane-status：primary（main ← integ/double @ f2ec893）unreadable
### 已結案
- 第 1 波：t10（T10，`double`）已合進 `main`（merge `9ca3e4c`，PR #20）；lane 紀錄在 `.current/history/2026-12/t10/`。
- T10 的 S3、S4、S5 已由人驗收通過（Decisions 的 reply #1、#2、#3）；reply #1 經 PR #21 合進 `main`，reply #2、#3 經後續的記帳 PR 合進 `main`。
- 沒有未配號的新發現，沒有代理裁決，沒有停在問題上的票。本清單沒有其他波次。
### 待人類決定
- T10 的 S6 由人在合併後的 `main` 上驗收，指令與預期輸出在 `docs/tickets/T10.md` 該情境的 Verification 行。通過後，票才改成 `done`，本清單才結案。
- 本次執行沒有把任何 PR 當成人類的回答。
- `CLAUDE.md`、`AGENTS.md`、`.antigravityrules` 的 agc 版本戳記是 5.0.0，舊於安裝版 6.5.0，是否要更新。
### 進行中的背景工作
無
