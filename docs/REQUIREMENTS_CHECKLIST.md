# Assignment alignment and submission checklist

Updated December 11, 2026 against the final-project instructions supplied by Kyle. This maps evidence to requirements; it is not an instructor's grading decision. Due December 16, 2026 at 11:59pm.

| Requirement | Evidence | Current status |
| --- | --- | --- |
| Existing application, shared public GitHub, description/technologies/features | [README](../README.md); CoinQuest was Kyle's existing project. GitHub repository metadata returned private=false and visibility=public again on December 9. | Evidence present. |
| Both partners contribute to repository/testing/documentation | [Contribution summary](kyle/CONTRIBUTION_SUMMARY.md), Bashir's [detail](bashir/docs/CONTRIBUTIONS.md), PRs #9/#10 and both authors' commits. | Evidence present; both recorded speaking sections are included in the [final presentation](presentation/README.md). |
| Test plan: objectives, scope, environment/tools, approach, risks, entry/exit criteria, deliverables | [TEST_PLAN](bashir/docs/TEST_PLAN.md). | All categories present; final scope/risks must remain honest. |
| Manual review of at least one source file | [App.jsx review](kyle/STATIC_TESTING.md), [guided decisions](kyle/REVIEW_DECISIONS.md). | Guided AI-assisted source comparison recorded; not described as unassisted review or personal command execution. |
| Automated static analysis; findings, recommendations, statuses, correction evidence | [Static report](kyle/STATIC_TESTING.md), lint evidence, original/current source and correction reports. | Evidence present; ST-03/ST-04 open. |
| Two black-box techniques and at least six cases with expected/actual/pass-fail | [Bashir's six original cases](bashir/docs/BLACK_BOX_TESTING.md) already cover EP/BVA. [Follow-up](kyle/BROWSER_FOLLOWUP.md) adds eight actual browser executions. | 18 executed: 17 pass, 1 fail, 0 blocked across disclosed environments. [Four new cases](kyle/LOCAL_INTEGRATION.md) use real local Supabase with synthetic data; executor attribution explicit. |
| White-box statement, branch, loop testing where applicable; at least four automated cases; results and coverage | [White-box report](kyle/WHITE_BOX_TESTING.md), 37 component cases, coverage; zero/one/multiple collection iterations cover applicable loops. | Evidence present; App statement 97.97%, branch 98.64%. Coverage is not proof of correctness. |
| At least two defect reports with ID/title, related test/review, environment, steps/location, expected/actual, severity/priority, status | [CQ-D001/CQ-D002](bashir/docs/DEFECT_REPORTS.md). | Required fields present; corrections and real local API/browser confirmations preserved; hosted deployment/closure pending. |
| At least three focused AI uses with complete prompt, activity, context, response use and decisions | [Four actual activities](kyle/AI_TESTING_LOG.md), [Kyle's decisions](kyle/REVIEW_DECISIONS.md), [Bashir's transparency](bashir/docs/Myparts.md). | Evidence present; actual prompts/limits preserved. Bashir reports reviewing/rerunning the follow-up in [his record](bashir/docs/PERSONAL_RERUN.md); final assessment review remains a student responsibility. |
| Commits and PRs from both members | [PR #9](https://github.com/ching202/CoinQuest/pull/9), [PR #10](https://github.com/ching202/CoinQuest/pull/10), merged with history retained. | Present. PRs #11/#12 are also merged; see the [latest review](reviews/2026-12-09-final-audit.md). |
| Presentation: plan, techniques, defects, AI use, results, final quality assessment | [Draft quality assessment](FINAL_QUALITY_ASSESSMENT.md) provides the evidence-based conclusion. | [Final slides and combined video](presentation/README.md) included; both partners accepted the existing recording. |
| Demonstration: running app, executed test, finding, correction/confirmation; both speak/participate | Existing fixture, original failure evidence, component/SQL commands can support the demo. Label simulations. | The combined recording includes the running local app, rollback finding, stored-state checks and executed API tests, narrated by Kyle. Bashir presents his testing and defect evidence. Both speak; AI-operated demonstrations remain attributed to Codex. Instructor evaluation of demonstration participation remains applicable. |
| Submission: public repository, reports, tests/coverage, defects, AI records, slides, contributions | [Project index](PROJECT_STATUS.md), both packages and this checklist. | Reports through PR #15 and the final slides/recording are included. Kyle reports no assigned Q&A questions. Submit the package and public repository link through Canvas. |

## What the assignment does and does not require

It requires at least six designed/executed black-box cases across two techniques, not completion of every one of the team's 18 planned cases. It does not explicitly mandate a live Supabase deployment, 100% coverage, or fixing every finding. Failed/blocked cases must retain their actual outcomes and implications in the quality assessment. The local defect corrections and retests are valid evidence of their stated scope; they do not establish live integration or production readiness.

## Final submission actions

1. Use the [final presentation materials](presentation/README.md) and the existing reports/evidence. Preserve ST-03/ST-04 and the hosted verification limitation.
2. Submit the final package and public main-branch link through Canvas, and retain the confirmation. Bashir needs the same ZIP and link for his own account.
3. If the instructor later supplies replacement Q&A questions, add the questions and answers with the final slides/video. Kyle confirmed on December 11 that none had been assigned. Recording format approval was confirmed earlier; earlier delivery conditions are not independently verified here.

The following dated gate is retained as historical context. Its earlier pending-slide/recording status is superseded by the published final materials above.

## December 9 submission gate

The [latest review](reviews/2026-12-09-final-audit.md) independently reproduces the reported automated results and links Bashir's personal rerun. Kyle confirms instructor approval for combining separately recorded sections. Slides and the actual joint demonstration remain absent from this repository snapshot; both partners must still speak and participate. Follow the [recording checklist](FINAL_RECORDING_CHECKLIST.md), including applicable instructor Q&A/early-delivery conditions. Dependency findings are now [assessed](DEPENDENCY_ASSESSMENT.md), not fixed or silently accepted.

Later December 9: [local Supabase integration](kyle/LOCAL_INTEGRATION.md) executes BB-06/07/08/17 successfully, adds eight API checks, and preserves the hosted verification limitation. The existing App and correction SQL are unchanged. This improves integration evidence without replacing the existing application or claiming the students have completed their presentation.
