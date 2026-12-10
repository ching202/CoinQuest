# CoinQuest final-project status

Updated December 9, 2026. Final due December 16, 2026 at 11:59pm, according to the supplied assignment. This is the current shared status; dated demonstration and execution records retain their historical context.

## Evidence and disposition

| Area | Evidence/status |
| --- | --- |
| Test planning | [Bashir's plan](bashir/docs/TEST_PLAN.md) contains objectives, scope, environment/tools, approach, risks, entry/exit criteria and deliverables; reviewed in PR #9. |
| Static testing | [Guided App.jsx review](kyle/STATIC_TESTING.md), four findings and clean ESLint. Kyle accepted the two fixes; ST-03/ST-04 remain open. |
| Black-box testing | [18 designed cases](bashir/docs/BLACK_BOX_TESTING.md): **13 passed, 1 failed, 4 blocked**. Bashir supplied six original passes; [Codex follow-up](kyle/BROWSER_FOLLOWUP.md) at Kyle's request added seven passes and one failure. Synthetic-service scope and attribution explicit; replays count once. |
| White-box testing | [37 component cases pass](kyle/WHITE_BOX_TESTING.md); statement, branch and collection/iteration coverage documented. App.jsx: 97.97% statements, 98.64% branches. Original full run retains 28 passes/2 failures. |
| Local SQL verification | 18 cases pass in PGlite, including rollback, false/null row reuse and repeat requests; this is not live Supabase verification. |
| Defects | [CQ-D001/CQ-D002](bashir/docs/DEFECT_REPORTS.md) locally corrected and retested; BB-16 now confirms false-row display in a simulated browser; quest saves/live confirmation remain pending; not closed. |
| AI use | [Kyle's focused activities](kyle/AI_TESTING_LOG.md), [review decisions](kyle/REVIEW_DECISIONS.md), and [Bashir's transparency notes](bashir/docs/Myparts.md) preserve actual prompts, context, response use and attribution. |
| Contributions | [Shared summary](kyle/CONTRIBUTION_SUMMARY.md) and [Bashir's detailed record](bashir/docs/CONTRIBUTIONS.md). Both partners have commits/PRs. |
| Presentation/demo | Slides and combined recording pending. Kyle confirms the separate-recording format is instructor-approved; both partners must speak and demonstrate. [Checklist](FINAL_RECORDING_CHECKLIST.md). |

## Repository and review

[PR #10](https://github.com/ching202/CoinQuest/pull/10) was approved by Bashir and merged into main as 191ca228acfa4e5ffc346a75388def4b5523ba6b. Its source matches corrected snapshot 6582a3bc0e90a158b6428b7af431c150f9706012.

[PR #9](https://github.com/ching202/CoinQuest/pull/9) was approved and merged as 2cc3ad6262a41d4cfd6e621dd381dfe582d28df3, retaining Bashir's package and the December 8 reconciliation. The [review record](reviews/2026-12-08-pr9-review.md) describes checks and limits. Main was integrated into the PR branch so both partners' cross-links resolve together.

Codex independently replayed the six fixture cases and reran the automated checks on December 8 at Kyle's request. These verification runs are separate from Bashir's historical browser observations and command rerun. No database changes were made.

## Remaining work, in order

1. Retain the merged [eight-case follow-up](kyle/BROWSER_FOLLOWUP.md), [Bashir's personal rerun](bashir/docs/PERSONAL_RERUN.md) and [December 9 independent verification](reviews/2026-12-09-final-audit.md). Four integration cases remain blocked: BB-06/07/08/17.
2. Resolve or retain the live integration limitation. Before any migration, inspect [database preflight requirements](kyle/CORRECTION_REVIEW.md). Successful persistence, failure handling and retries need controlled live verification before claiming live defect closure. Do not infer deployment from a merged PR.
3. Both partners review the [draft quality assessment](FINAL_QUALITY_ASSESSMENT.md) and [requirements checklist](REQUIREMENTS_CHECKLIST.md). ST-03/ST-04, blocked cases, integration limits and prior dependency advisories remain visible.
4. Prepare and rehearse the shared presentation/demo. Show the running app, an executed test, a defect/finding and its correction or confirmation. A fixture demonstration must be labeled as simulated.
5. Check final repository visibility, evidence and slide links, then submit the shared repository by the assignment deadline.

The local checks support the corrected behavior within their tested scope. They do not establish live Supabase deployment, permissions, persistence, concurrency, or production readiness.

**Latest live-access check:** Kyle opened the project; the dashboard reported Unhealthy and Table Editor timed out. No SQL ran and current migration/function installation remains unknown. See [the access record](kyle/evidence/browser-followup-2026-12-08/LIVE_ACCESS.txt).

## Latest review and risk assessment

Bashir merged PRs #12 and #11; main at the start of this audit was d6487e8. His personal rerun record reports the same 13/1/4 browser totals. Codex independently reproduced 37 component/18 SQL passes, lint/build and coverage on that merged baseline. These are repeats, not extra distinct cases. The [dependency assessment](DEPENDENCY_ASSESSMENT.md) confirms 12 development-tree findings (including one critical); the production-only audit reports 0. Findings remain open. No new live Supabase inspection was performed on December 9.
