# Fan-out: conductor test run（T1 → T2，兩個波次）
base: 7e43487    integration branch: integ/conductor-test
mailbox: ../only-test-lanes/_mailbox

**狀態：已結案 2026-11-29。** 兩波都合進 `main`，本清單不發版。第 1 波：t1（T1）經 PR #4（merge `c9aac0f`）；Roll-up：2 個 task、hop 7/14、review 退回 1 次（測試缺陷，已修）、證據 2/2；lane 層 CI t1 run 46276404238 @ `97e34e5` 綠。第 2 波：t2（T2）以 `--no-ff` 合進 `integ/conductor-test`（merge `47eebe9`，零衝突、沒有需審的解衝突），merge-invariants PASS；`npm run build` exit 0；本機全套 5/5；lane 層 CI t2 run 46277449656 @ `fa19d45` 綠；Roll-up：2 個 task、hop 4/14、review 退回 0 次、證據 2/2。

範圍由人類指定（integrator prompt「fan-out docs/discussions/2026-11-28-conductor-test.md」，2026-11-29，在調節器下開啟）。票面以討論紀錄的裁定 Q1 與票檔 `docs/tickets/T1.md`、`docs/tickets/T2.md` 為準，不重開；波次表在討論紀錄 *Approval* 核准（2026-11-28）。兩個 `波次`，各一條 lane：第 1 波 t1（T1），第 2 波 t2（T2，依賴 t1）。每個波次各以一個 PR 合進 `main`（`integ/conductor-test` 在第 1 波合併、刪除後，第 2 波自當時的 `main` 重開同名分支）。本清單不發版。

## 派工前核對（整合者，2026-11-29，規劃時；派工時在派工 base 重做一次）
- `main` = `origin/main` = `ba7e8d4`；`git worktree list` 只有 primary；`feat/t1-*`、`feat/t2-*`、`integ/conductor-test` 本機與 `origin` 都不存在；`../only-test-lanes/` 不存在。
- primary 沒有 handoff（新專案）；drift 檢查回報「task list exists but handoff state is missing」，屬新專案預期，不 sync。`tw_get_state` 把 `tasks.md` 遷移成 index 形式（多兩行註解），未 commit。
- `.current/.config.json`：`cutApprovalAutoTier` = `{ "manifest": true }`；沒有 `laneProtocolAddendum`、`knowledge`、`laneLaunchLimit`、`waveDoneAt`（預設 `merged`）。沒有 addendum：build = `npm run build`、全套 = `npm test`（`node --test test/*.test.mjs`），CI 檢查用 `gh run list --commit <sha>`／`gh run view <run id>`；CI 在 `feat/**`、`integ/**`、`docs/**` push 與對 `main` 的 PR 觸發。
- 沒有共用生成物（沒有 goldens、budget、tracked build output）。

## Lanes
| lane | 票 | branch | worktree | 擁有 | 禁止 | 範圍切線 | 相依 | 波次 | approval |
|---|---|---|---|---|---|---|---|---|---|
| t1 | T1 | feat/t1-add | ../only-test-lanes/t1 | `src/add.mjs`（新）、`test/add.test.mjs`（新）、`specs/t1-*.md`、`.current/t1/**`、`qa_reports/`、`review_reports/` | `src/sum.mjs`、`test/sum.test.mjs`、`test/smoke.test.mjs`；`docs/discussions/**`、`docs/tickets/**`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T1 的 S1–S2——`add(a, b)` 回傳兩數之和；任一參數不是 number 時丟 `TypeError`，訊息點名壞參數。ES module（`package.json` 是 `type: module`），具名 export `add`。不做：`sum`（T2）；任何依賴或 `package.json` 變動 | 無 | 1 | — |
| t2 | T2 | feat/t2-sum | ../only-test-lanes/t2 | `src/sum.mjs`（新）、`test/sum.test.mjs`（新）、`specs/t2-*.md`、`.current/t2/**`、`qa_reports/`、`review_reports/` | `src/add.mjs`、`test/add.test.mjs`、`test/smoke.test.mjs`；`docs/discussions/**`、`docs/tickets/**`；`specs/fanout-*.md`；`.github/**`；`package.json`、`tasks.md`、`README.md`、`AGENTS.md`、`CLAUDE.md`、`.antigravityrules`；`.current/.config.json` | 做：T2 的 S1–S2——`sum(list)` 以 `src/add.mjs` 的 `add` 逐項相加；空清單回 0。具名 export `sum`，只 import `add`、不改它。不做：改 `add`；任何依賴或 `package.json` 變動 | t1 | 2 | — |

## 所有權重劃（相對於 lane-protocol 預設）
- 無重劃、無拆票。兩條 lane 的擁有欄互斥；`qa_reports/`、`review_reports/` 兩條都列，但在不同 `波次`，時間上不重疊。
- `docs/tickets/**` 列在兩條 lane 的禁止欄（不在票的 allowed paths 內）。qa 若照 `docs/ticket-format.md` 把 `Verification: automated test` 改成具名測試，只限原地改該票的 Verification 行，視為機械性越界，整合者在收工核對時接受並記一列 Decisions。

### 交給 lane 的 PM（寫進 cut）
- **走法**：鏈（qa-engineer → sr-engineer → code-reviewer）。qa-engineer 先寫每個情境的測試；sr-engineer 照測試實作、不改 qa 的測試；code-reviewer 裁判、寫 PASS、`tw_complete_task`。
- **approval 留空（manifest tier）**：cut 經整合者信箱預審 `close` 後，照憲法 §3.1 manifest tier 寫 `cut_approved: true` 與 `pending_notes` 行 `cut-approved: manifest-tier (specs/fanout-conductor-test.md, Decisions <最新人類列的日期>)`。Gate Summary 不得有選項或 needs human ruling 項；有就停票。
- **一個 feature、一次 cut**：寫在 `specs/<lane>-*.md`；每個 AC 都要有實作 task，不只 qa task。
- cut 預審的信件 `type: proposal`，`re:` 含 `cut`（例如 `re: cut t1`）；每一跳都在信箱回報進度。
- 禁止 `git commit --amend`（憲法 §6）；收工前 grep 證據檔有沒有絕對路徑。

## 完成定義 → 票
| 完成定義條目 | 由哪張票讓它成立 | 同一波？ |
|---|---|---|
| `add` 兩數相加、非 number 丟 TypeError（T1 S1–S2） | t1（T1） | ✓（第 1 波） |
| `sum` 以 `add` 相加、空清單回 0（T2 S1–S2） | t2（T2） | ✓（第 2 波） |
| 每波合併後全套 CI 綠、`npm audit --audit-level=high` exit 0 | 整合者（5b） | ✓ |
| 本清單結案時寫 `## 接手步驟`，狀態行以「已結案」開頭 | 整合者（6） | ✓ |

## 整合後（整合者自己的 commit／接線）
- 每波 merge 後 `node <agc install>/scripts/merge-invariants.mjs`。
- 調節器下：第 1 波 PR 合併後，整合者 1 回報 wave-done；第 2 波由調節器開的下一個整合者以 `接手` 接手並啟動。
- 沒有接線票。不發版。

## 合併順序
1. 第 1 波：`integ/conductor-test` 自當時的 `main` 開 ← `--no-ff` t1 → merge-invariants → build、audit、記帳 commit → `finish t1`（`--shipped --base integ/conductor-test`）→ push、CI、`gh pr create`、`gh pr merge --auto --merge` → merged 後 `git switch main`、`git -c pull.rebase=false pull --ff-only`、`git branch -d integ/conductor-test`。
2. 第 2 波：`integ/conductor-test` 自當時的 `main` 重開 ← `--no-ff` t2 → 同上 → `fanout.mjs handoff --closing`、結案。不發版。

## Dispatch pins
- t1、t2：無 pin。

## Decisions
| 日期 | 裁決者 | 內容 | 出處 |
|---|---|---|---|
| 2026-11-28 | 人類 | 波次表：第 1 波 T1；第 2 波 T2，依賴 T1；票檔 T1、T2 與裁定 Q1 | `docs/discussions/2026-11-28-conductor-test.md`（*Approval*），commit `d1cc54c` |
| 2026-11-29 | 整合者 | Stage 1：兩條 lane、兩個波次；擁有欄互斥，無重劃、無拆票、無共用生成物 | 本檔 |
| 2026-11-29 | 整合者 | 自動：只改順序或分組 — 票組與核准的波次表相同（2 張票），核准的 1 條相依都保留，每條 lane 的擁有檔都在其票的允許路徑內（`fanout.mjs waves` exit 0） | 本檔；`docs/discussions/2026-11-28-conductor-test.md` |
| 2026-11-29 | 整合者 | 派工前核對（§8b）：render 在沒有 `laneProtocolAddendum` 時讓 lane 讀相對路徑 `docs/lane-protocol.md`，本 repo 沒有這個檔；照人類裁定加 `docs/lane-protocol-addendum.md` 並設 config 鍵。原 base `3d16754` 的 worktree 沒有 addendum 也沒有該 config 鍵，`base:` 改為帶著兩者的 `7e43487`；擁有／禁止欄不變 | 本檔；addendum PR |
| 2026-11-29 | 人類 | 裁定：加 lane addendum；`docs/tickets/**` 維持禁止，cut 預審時告訴每條 lane 只准原地改自己票檔的 Verification 行與 `status:` 行，收尾各記一列整合者 Decisions；`tasks.md` 遷移與 `.current/_primary/` 一起 commit | 整合者 session（人類貼上的裁定） |
| 2026-11-29 | 整合者 | t1 cut 預審 `close`（to-lane#3）：spec @ `5d90ffc`；`check --cut` exit 0（2 token、0 越界）；S1、S2 皆有實作 task（T-T1-02），qa T-T1-01。to-lane#3 要 lane 把稽核行日期改成 2026-11-29 是整合者的錯：lane base `7e43487` 上的清單只有 2026-11-28 那列人類列，lane 照它寫的 `Decisions 2026-11-28` 成立（to-lane#4） | t1 信箱 to-integrator#2、#3，to-lane#3、#4 |
| 2026-11-29 | 整合者 | 接受越界（照 2026-11-29 人類裁定）：t1 原地改 `docs/tickets/T1.md` 兩行 `Verification:`（改成具名測試），`status:` 行未動，其他行未動 | t1 信箱 to-integrator#7；`git diff main...feat/t1-add -- docs/tickets/` |
| 2026-11-29 | 整合者 | t1 收工回報核對通過並 `close`（to-lane#5）：`feat/t1-add` @ `97e34e5`（13 commit）；`fanout check --base main` 12 檔、唯一越界為上一列；證據 `review_reports/review_T-T1-01.md` 第 2 輪 APPROVED（covers T-T1-01、T-T1-02）；worktree 乾淨；無 pending-tickets；lane 層 CI run 46276404238 @ `97e34e5` 綠。裁判 recommended／optional 三項（S2 斷言比票面略窄；`add` 接受 NaN／Infinity；日後加依賴要 commit lockfile）列在結案報告，不開票 | t1 信箱 to-integrator#7、to-lane#5；`review_reports/review_T-T1-01.md` |
| 2026-11-29 | 整合者 | 依賴稽核：`npm audit --audit-level=high` 回 `ENOLOCK`——repo 零依賴、沒有 lockfile，沒有可稽核的依賴樹，不算 HIGH／CRITICAL 發現；lane 的裁判兩輪也如此判斷 | merge 後 audit 輸出 |
| 2026-11-29 | 整合者 | 5b：`integ/conductor-test` 自 `main` @ `20510c8` 開，`--no-ff` 合進 t1（merge `1591076`，零衝突），merge-invariants PASS；build exit 0；本機全套 3/3 | 本檔 |
| 2026-11-29 | 整合者 | 接手第 2 波：`handoff --check` exit 0（0 DIFF、3 MOVED，PR #4 已合併）；派工前核對：`main` = `origin/main` = `c9aac0f`（含 `src/add.mjs`），無 `feat/t2-*`；啟動器以 `main` 為 base 開 t2 | 本檔 |
| 2026-11-29 | 整合者 | t2 cut 預審 `close`（to-lane#1）：spec @ `8f0c569`；`check --cut` exit 0（2 token、0 越界）；S1、S2 皆有實作 task（T-T2-02），qa T-T2-01 | t2 信箱 to-integrator#1、to-lane#1 |
| 2026-11-29 | 整合者 | 接受越界（照 2026-11-29 人類裁定）：t2 原地改 `docs/tickets/T2.md` 兩行 `Verification:`（改成具名測試），`status:` 行未動，其他行未動 | t2 信箱 to-integrator#2；`git diff main...feat/t2-sum -- docs/tickets/` |
| 2026-11-29 | 整合者 | t2 收工回報核對通過並 `close`（to-lane#2）：`feat/t2-sum` @ `fa19d45`（8 commit）；`fanout check --base main` 12 檔、唯一越界為上一列；證據 `review_reports/review_T-T2-01.md` 第 1 輪 APPROVED（covers T-T2-01、T-T2-02）；worktree 乾淨；無 pending-tickets；`src/add.mjs` 未動；lane 層 CI run 46277449656 @ `fa19d45` 綠。裁判 recommended 一項（S1 可加第二個數值斷言）與 agc check advisory 一項（測試檔註解區塊 9 行，上限 7）列在結案報告，不開票 | t2 信箱 to-integrator#2、to-lane#2；`review_reports/review_T-T2-01.md` |
| 2026-11-29 | 整合者 | 5b 第 2 波：`integ/conductor-test` 自 `main` @ `c9aac0f` 重開，`--no-ff` 合進 t2（merge `47eebe9`，零衝突），merge-invariants PASS；build exit 0；`npm audit` 同第 1 波回 `ENOLOCK`（零依賴）；本機全套 5/5；`agc feature finish t2 --shipped` 已跑 | 本檔 |

## 接手步驟
（事實欄位由 `node scripts/fanout.mjs handoff` 產生；接手時先跑 `node scripts/fanout.mjs handoff --check <manifest>`。`<待填：…>` 由整合者填寫。）
### 核對 primary
- 目標分支：main @ c9aac0f
- 目標分支對 origin：一致
- git status：乾淨
- worktree：primary（main ← integ/conductor-test @ ab0bfa9）
- lane-status：primary（main ← integ/conductor-test @ ab0bfa9）unreadable
### 已結案
- 第 1 波：t1（T1，`add`）經 PR #4 合進 `main`（merge `c9aac0f`）；lane 紀錄在 `.current/history/2026-11/t1/`。
- 第 2 波：t2（T2，`sum`）合進 `integ/conductor-test`（merge `47eebe9`），`agc feature finish t2 --shipped` 已跑：lane 紀錄在 `.current/history/2026-11/t2/`，worktree、branch、信箱已拆。兩波都沒有未配號的新發現。兩個波次全數完成，本清單已結案。
### 待人類決定
- 是否發版：本清單不發版，由人類決定。
- agc 缺陷兩項是否回報上游：(1) 沒有 `laneProtocolAddendum` 時，`render` 讓 lane 讀相對路徑 `docs/lane-protocol.md`，非 agc repo 沒有這個檔；(2) lane-protocol 要 batch lane 改自己票檔的 `status:` 與 Verification 行，但票檔不算 lane 的隱含 bookkeeping，`fanout check` 會報越界。
- 票檔 `docs/tickets/T1.md`、`docs/tickets/T2.md` 的 `status:` 行仍是 `not started`（兩條 lane 都沒改，整合者不改票），是否要更新。
### 進行中的背景工作
無
