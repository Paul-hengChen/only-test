# Fan-out: conductor S9 re-run（T3 → T4，兩個波次）
base: 439915b    integration branch: integ/conductor-s9-rerun
mailbox: ../only-test-lanes/_mailbox

**狀態：已結案 2026-11-30。** 第 1 波：t3（T3）合進 `integ/conductor-s9-rerun`（merge `16c05f4`），經 PR #9 合進 `main`；Roll-up：2 個 task、hop 4/14、review 退回 0 次、證據 2/2；lane 層 CI t3 run 46363118952 @ `b416b68` 綠。第 2 波：t4（T4）合進重開的 `integ/conductor-s9-rerun`（merge `e6bf68d`），經 PR 合進 `main`；Roll-up：2 個 task、hop 4/14、review 退回 0 次、證據 2/2；lane 層 CI t4 run 46365941806 @ `15e8ccd` 綠。兩個波次全數完成；不發版。

範圍由人類指定（integrator prompt「fan-out docs/discussions/2026-11-30-conductor-s9-rerun.md」，2026-11-30，在調節器下開啟）。票面以討論紀錄的裁定 Q1 與票檔 `docs/tickets/T3.md`、`docs/tickets/T4.md` 為準，不重開；波次表在討論紀錄 *Approval* 核准（2026-11-30）。兩個 `波次`，各一條 lane：第 1 波 t3（T3），第 2 波 t4（T4，依賴 t3）。每個波次各以一個 PR 合進 `main`（`integ/conductor-s9-rerun` 在第 1 波合併、刪除後，第 2 波自當時的 `main` 重開同名分支）。本清單不發版。

## 派工前核對（整合者，2026-11-30）
- `main` = `origin/main` = `8d05b64`；`git worktree list` 只有 primary；`git status` 乾淨；`feat/t3-*`、`feat/t4-*`、`integ/conductor-s9-rerun` 本機與 `origin` 都不存在；`../only-test-lanes/_mailbox/` 存在且為空。
- primary 沒有 handoff；drift 檢查回報「task list exists but handoff state is missing」，與上一份清單相同，屬預期，不 sync。
- `.current/.config.json`：`cutApprovalAutoTier` = `{ "manifest": true }`；`laneProtocolAddendum` = `docs/lane-protocol-addendum.md`（存在、已追蹤）；沒有 `knowledge`、`laneLaunchLimit`、`waveDoneAt`（預設 `merged`）。build = `npm run build`、全套 = `npm test`；CI 在 `feat/**`、`integ/**`、`docs/**`、`main` push 與對 `main` 的 PR 觸發。
- 沒有共用生成物。`src/multiply.mjs`、`test/multiply.test.mjs`、`src/product.mjs`、`test/product.test.mjs` 都是新檔（`git ls-files` 無）。

## Lanes
| lane | 票 | branch | worktree | 擁有 | 禁止 | 範圍切線 | 相依 | 波次 | approval |
|---|---|---|---|---|---|---|---|---|---|
| t3 | T3 | feat/t3-multiply | ../only-test-lanes/t3 | `src/multiply.mjs`（新）、`test/multiply.test.mjs`（新）、`specs/t3-*.md`、`.current/t3/**`、`qa_reports/`、`review_reports/` | `src/add.mjs`、`src/sum.mjs`、`src/product.mjs`、`test/add.test.mjs`、`test/sum.test.mjs`、`test/product.test.mjs`、`test/smoke.test.mjs`；`docs/discussions/**`、`docs/tickets/**`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T3 的 S1–S2——`multiply(a, b)` 回傳兩數之積；任一參數不是 number 時丟 `TypeError`，訊息點名壞參數。ES module，具名 export `multiply`。不做：`product`（T4）；任何依賴或 `package.json` 變動 | 無 | 1 | — |
| t4 | T4 | feat/t4-product | ../only-test-lanes/t4 | `src/product.mjs`（新）、`test/product.test.mjs`（新）、`specs/t4-*.md`、`.current/t4/**`、`qa_reports/`、`review_reports/` | `src/add.mjs`、`src/sum.mjs`、`src/multiply.mjs`、`test/add.test.mjs`、`test/sum.test.mjs`、`test/multiply.test.mjs`、`test/smoke.test.mjs`；`docs/discussions/**`、`docs/tickets/**`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T4 的 S1–S2——`product(list)` 以 `src/multiply.mjs` 的 `multiply` 逐項相乘；空清單回 1。具名 export `product`，只 import `multiply`、不改它。不做：改 `multiply`；任何依賴或 `package.json` 變動 | t3 | 2 | — |

## 所有權重劃（相對於 lane-protocol 預設）
- 無重劃、無拆票。兩條 lane 的擁有欄互斥；`qa_reports/`、`review_reports/` 兩條都列，但在不同 `波次`，時間上不重疊。
- `docs/tickets/**` 列在兩條 lane 的禁止欄（不在票的 allowed paths 內）。lane 原地改自己票檔的 `Verification:` 行或 `status:` 行，視為機械性越界，整合者收工核對時接受並記一列 Decisions；其他行不准動。

### 交給 lane 的 PM（寫進 cut）
- **走法**：鏈（qa-engineer → sr-engineer → code-reviewer）。qa-engineer 先寫每個情境的測試；sr-engineer 照測試實作、不改 qa 的測試；code-reviewer 裁判、寫 PASS、`tw_complete_task`。
- **approval 留空（manifest tier）**：cut 經整合者信箱預審 `close` 後，照憲法 §3.1 manifest tier 寫 `cut_approved: true` 與 `pending_notes` 行 `cut-approved: manifest-tier (specs/fanout-conductor-s9-rerun.md, Decisions <最新人類列的日期>)`。Gate Summary 不得有選項或 needs human ruling 項；有就停票。
- **一個 feature、一次 cut**：寫在 `specs/<lane>-*.md`；每個 AC 都要有實作 task，不只 qa task。
- cut 預審的信件 `type: proposal`，`re:` 含 `cut`（例如 `re: cut t3`）；每一跳都在信箱回報進度。
- 禁止 `git commit --amend`（憲法 §6）；收工前 grep 證據檔有沒有絕對路徑。

## 完成定義 → 票
| 完成定義條目 | 由哪張票讓它成立 | 同一波？ |
|---|---|---|
| `multiply` 兩數相乘、非 number 丟 TypeError（T3 S1–S2） | t3（T3） | ✓（第 1 波） |
| `product` 以 `multiply` 相乘、空清單回 1（T4 S1–S2） | t4（T4） | ✓（第 2 波） |
| 每波合併後全套 CI 綠 | 整合者（5b） | ✓ |
| 本清單結案時寫 `## 接手步驟`，狀態行以「已結案」開頭 | 整合者（6） | ✓ |

## 整合後（整合者自己的 commit／接線）
- 每波 merge 後 `node <agc install>/scripts/merge-invariants.mjs`。
- 調節器下：第 1 波 PR 合併後，整合者 1 回報 wave-done；第 2 波由調節器開的下一個整合者以 `接手` 接手並啟動。
- 沒有接線票。不發版。

## 合併順序
1. 第 1 波：`integ/conductor-s9-rerun` 自當時的 `main` 開 ← `--no-ff` t3 → merge-invariants → build、記帳 commit → `finish t3`（`--shipped --base integ/conductor-s9-rerun`）→ push、CI、`gh pr create`、`gh pr merge --auto --merge` → merged 後 `git switch main`、`git -c pull.rebase=false pull --ff-only`、`git branch -d integ/conductor-s9-rerun`。
2. 第 2 波：`integ/conductor-s9-rerun` 自當時的 `main` 重開 ← `--no-ff` t4 → 同上 → `fanout.mjs handoff --closing`、結案。不發版。

## Dispatch pins
- t3、t4：無 pin。

## Decisions
| 日期 | 裁決者 | 內容 | 出處 |
|---|---|---|---|
| 2026-11-30 | 人類 | 波次表：第 1 波 T3；第 2 波 T4，依賴 T3；票檔 T3、T4 與裁定 Q1 | `docs/discussions/2026-11-30-conductor-s9-rerun.md`（*Approval*），commit `fe63cca` |
| 2026-11-30 | 整合者 | Stage 1：兩條 lane、兩個波次；擁有欄互斥，無重劃、無拆票、無共用生成物 | 本檔 |
| 2026-11-30 | 整合者 | 自動：只改順序或分組 — 票組與核准的波次表相同（2 張票），核准的 1 條相依都保留，每條 lane 的擁有檔都在其票的允許路徑內（`fanout.mjs waves` exit 0） | 本檔；`docs/discussions/2026-11-30-conductor-s9-rerun.md` |
| 2026-11-30 | 整合者 | 派工前核對（§8b）：啟動器第 1 波以清單 `base:` 為起點；原 base `8d05b64` 不含本清單，lane 無法滿足 manifest tier 條件 (2)。`base:` 改為帶著本清單的 `439915b`（PR #7 merge）；擁有／禁止欄不變 | 本檔；PR #7 |
| 2026-11-30 | 整合者 | t3 cut 預審 `close`（to-lane#1）：spec @ `796ee11`；`check --cut` exit 0（2 token、0 越界）；S1、S2 皆有實作 task（T-T3-02），qa T-T3-01 | t3 信箱 to-integrator#1、to-lane#1 |
| 2026-11-30 | 整合者 | t3 收工回報核對通過並 `close`（to-lane#2）：`feat/t3-multiply` @ `b416b68`（8 commit）；`fanout check --base main` 11 檔、0 越界；證據 `review_reports/review_T-T3-01.md` 第 1 輪 APPROVED（covers T-T3-01、T-T3-02）；worktree 乾淨；無 pending-tickets；`docs/tickets/T3.md` 未動；lane 層 CI run 46363118952 @ `b416b68` 綠。裁判 recommended 一項（沒有測第二個參數非 number，例如 `multiply(3, "4")`；需先加情境）列在結案報告，不開票 | t3 信箱 to-integrator#5、to-lane#2；`review_reports/review_T-T3-01.md` |
| 2026-11-30 | 整合者 | 5b 第 1 波：`integ/conductor-s9-rerun` 自 `main` @ `736404e` 開，`--no-ff` 合進 t3（merge `16c05f4`，零衝突、沒有需審的解衝突），merge-invariants PASS；build exit 0；`npm audit` 回 `ENOLOCK`（零依賴，同上一份清單）；`agc feature finish t3 --shipped` 已跑；t3 視窗以 `lane-launch --close-finished` 關閉 | 本檔 |
| 2026-11-30 | 整合者 | 第 2 波接手：`fanout.mjs handoff --check` exit 0（0 DIFF、3 MOVED）；派工前核對：`main` = `origin/main` = `51399e5`（含 `src/multiply.mjs`），`src/product.mjs`、`test/product.test.mjs` 未追蹤；啟動器第 2 波自 `main` 起 t4 | 本檔 |
| 2026-11-30 | 整合者 | t4 cut 預審 `close`（to-lane#1）：spec @ `5e4e59a`；`check --cut` exit 0（1 票、2 token、0 越界）；S1、S2 皆有實作 task（T-T4-02），qa T-T4-01 | t4 信箱 to-integrator#1、to-lane#1 |
| 2026-11-30 | 整合者 | t4 收工回報核對通過並 `close`（to-lane#2）：`feat/t4-product` @ `15e8ccd`（9 commit）；`fanout check --base main` 11 檔、0 越界；證據 `review_reports/review_T-T4-01.md` 第 1 輪 APPROVED（covers T-T4-01、T-T4-02）；worktree 乾淨；無 pending-tickets；`docs/tickets/T4.md` 未動；lane 層 CI run 46365941806 @ `15e8ccd` 綠。lane 提到的 agc check 建議（`test/product.test.mjs` 註解區塊 10 行，超過 7 行）列在結案報告，不開票 | t4 信箱 to-integrator#3、to-lane#2；`review_reports/review_T-T4-01.md` |
| 2026-11-30 | 整合者 | 5b 第 2 波：`integ/conductor-s9-rerun` 自 `main` @ `51399e5` 重開，`--no-ff` 合進 t4（merge `e6bf68d`，零衝突、沒有需審的解衝突），merge-invariants PASS；build exit 0；`npm audit` 回 `ENOLOCK`（零依賴，同第 1 波）；`agc feature finish t4 --shipped` 已跑；t4 視窗以 `lane-launch --close-finished` 關閉 | 本檔 |

## 接手步驟
（事實欄位由 `node scripts/fanout.mjs handoff` 產生；接手時先跑 `node scripts/fanout.mjs handoff --check <manifest>`。`<待填：…>` 由整合者填寫。）
### 核對 primary
- 目標分支：main @ 51399e5
- 目標分支對 origin：一致
- git status：乾淨
- worktree：primary（main ← integ/conductor-s9-rerun @ c49dbf0）
- lane-status：primary（main ← integ/conductor-s9-rerun @ c49dbf0）unreadable
### 已結案
- 第 1 波：t3（T3，`multiply`）經 PR #9 合進 `main`；lane 紀錄在 `.current/history/2026-11/t3/`。
- 第 2 波：t4（T4，`product`）合進 `integ/conductor-s9-rerun`（merge `e6bf68d`），`agc feature finish t4 --shipped` 已跑：lane 紀錄在 `.current/history/2026-11/t4/`，worktree、branch、信箱已拆，視窗已關。沒有未配號的新發現。
- 本清單兩個波次全數完成。
### 待人類決定
- 是否發版：本清單不發版，由人類決定。
- 票檔 `docs/tickets/T3.md`、`docs/tickets/T4.md` 的 `status:` 行仍是 `not started`（lane 未改、整合者不改票），是否要更新。
### 進行中的背景工作
無
