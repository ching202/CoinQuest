# CoinQuest final-project status

Updated December 9, 2026. Final due December 16, 2026 at 11:59pm, according to the supplied assignment. This is the current shared status; dated demonstration and execution records retain their historical context.

## Evidence and disposition

| Area | Evidence/status |
| --- | --- |
| Test planning | [Bashir's plan](bashir/docs/TEST_PLAN.md) contains objectives, scope, environment/tools, approach, risks, entry/exit criteria and deliverables; reviewed in PR #9. |
| Static testing | [Guided App.jsx review](kyle/STATIC_TESTING.md), four findings and clean ESLint. Kyle accepted the two fixes; ST-03/ST-04 remain open. |
| Black-box testing | [18 designed cases](bashir/docs/BLACK_BOX_TESTING.md): **17 passed, 1 failed, 0 blocked**, across their disclosed environments. The [four local integration passes](kyle/LOCAL_INTEGRATION.md) at Kyle's request are Codex executions, not Bashir's personal reruns. |
| White-box testing | [37 component cases pass](kyle/WHITE_BOX_TESTING.md); statement, branch and collection/iteration coverage documented. App.jsx: 97.97% statements, 98.64% branches. Original full run retains 28 passes/2 failures. |
| Local SQL verification | 18 cases pass in PGlite, including rollback, false/null row reuse and repeat requests; this is not live Supabase verification. |
| Local Supabase integration | Eight API checks pass. BB-06/07/08/17 pass in the browser with database inspection; real PostgreSQL saves, reload persistence and rollback confirmed using synthetic data. [Setup](../local-demo/README.md). |
| Defects | [CQ-D001/CQ-D002](bashir/docs/DEFECT_REPORTS.md) corrected and confirmed locally, including real local API rollback and false/null row reuse. Hosted deployment/closure remains pending; neither is described as production-closed. |
| AI use | [Kyle's focused activities](kyle/AI_TESTING_LOG.md), [review decisions](kyle/REVIEW_DECISIONS.md), and [Bashir's transparency notes](bashir/docs/Myparts.md) preserve actual prompts, context, response use and attribution. |
| Contributions | [Shared summary](kyle/CONTRIBUTION_SUMMARY.md) and [Bashir's detailed record](bashir/docs/CONTRIBUTIONS.md). Both partners have commits/PRs. |
| Presentation/demo | Slides and combined recording pending. Kyle confirms the separate-recording format is instructor-approved; both partners must speak and demonstrate. [Checklist](FINAL_RECORDING_CHECKLIST.md). |

## Repository and review

[PR #10](https://github.com/ching202/CoinQuest/pull/10) was approved by Bashir and merged into main as 191ca228acfa4e5ffc346a75388def4b5523ba6b. Its source matches corrected snapshot 6582a3bc0e90a158b6428b7af431c150f9706012.

[PR #9](https://github.com/ching202/CoinQuest/pull/9) was approved and merged as 2cc3ad6262a41d4cfd6e621dd381dfe582d28df3, retaining Bashir's package and the December 8 reconciliation. The [review record](reviews/2026-12-08-pr9-review.md) describes checks and limits. Main was integrated into the PR branch so both partners' cross-links resolve together.

Codex independently replayed the six fixture cases and reran the automated checks on December 8 at Kyle's request. These verification runs are separate from Bashir's historical browser observations and command rerun. No database changes were made.

## Remaining work, in order

1. Bashir reviews and replays the [new local integration setup/results](kyle/LOCAL_INTEGRATION.md). Retain the original six cases, December 8 follow-up, personal rerun and earlier audit as dated evidence.
2. Retain hosted verification as a limitation. The four designed cases now pass locally; this does not verify hosted access rules or deployment. Before any hosted migration, inspect [preflight requirements](kyle/CORRECTION_REVIEW.md).
3. Both partners review the [quality assessment](FINAL_QUALITY_ASSESSMENT.md) and [requirements checklist](REQUIREMENTS_CHECKLIST.md). ST-03/ST-04, hosted integration limits and dependency advisories remain visible.
4. Prepare and rehearse the shared presentation/demo. Show the running local app, an executed test, a finding and its correction/confirmation. Label synthetic data and identify simulated-service versus real local database evidence.
5. Check final repository visibility, evidence and slide links, then submit the shared repository by the assignment deadline.

The checks support local Supabase persistence, rollback and repeat-request behavior under the stated fixture access rules. Hosted deployment, real-user ownership, general concurrency and production readiness remain unverified.

**Hosted access:** The December 8 [access record](kyle/evidence/browser-followup-2026-12-08/LIVE_ACCESS.txt) reported Unhealthy/timeouts. A December 9 retry briefly loaded the dashboard: public functions were empty and the completion-pair index was absent. Policies then failed with an SSL error. No hosted SQL or migration was executed. The new environment is local and independent.

## Earlier December 9 review and risk assessment

Bashir merged PRs #12 and #11; main at the start of that audit was d6487e8. His personal rerun record reports the then-current 13/1/4 browser totals. Codex reproduced 37 component/18 SQL passes, lint/build and coverage. The later local integration results above supersede the blocked-case count. The [dependency assessment](DEPENDENCY_ASSESSMENT.md) records 12 development-tree findings (including one critical); the production-only audit reported 0. Those findings remain open. Added CLI/container dependencies are pinned but are not covered by that earlier npm audit.
