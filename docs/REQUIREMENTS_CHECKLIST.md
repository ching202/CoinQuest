# Assignment alignment and submission checklist

Checked December 8, 2026 against the final-project instructions supplied by Kyle. This maps evidence to requirements; it is not an instructor's grading decision. Due December 16, 2026 at 11:59pm.

| Requirement | Evidence | Current status |
| --- | --- | --- |
| Existing application, shared public GitHub, description/technologies/features | [README](../README.md); CoinQuest was Kyle's existing project. GitHub repository metadata returned private=false and visibility=public on December 8. | Evidence present. |
| Both partners contribute to repository/testing/documentation | [Contribution summary](kyle/CONTRIBUTION_SUMMARY.md), Bashir's [detail](bashir/docs/CONTRIBUTIONS.md), PRs #9/#10 and both authors' commits. | Evidence present; both still need presentation/demo participation. |
| Test plan: objectives, scope, environment/tools, approach, risks, entry/exit criteria, deliverables | [TEST_PLAN](bashir/docs/TEST_PLAN.md). | All categories present; final scope/risks must remain honest. |
| Manual review of at least one source file | [App.jsx review](kyle/STATIC_TESTING.md), [guided decisions](kyle/REVIEW_DECISIONS.md). | Guided AI-assisted source comparison recorded; not described as unassisted review or personal command execution. |
| Automated static analysis; findings, recommendations, statuses, correction evidence | [Static report](kyle/STATIC_TESTING.md), lint evidence, original/current source and correction reports. | Evidence present; ST-03/ST-04 open. |
| Two black-box techniques and at least six cases with expected/actual/pass-fail | [Bashir's six original cases](bashir/docs/BLACK_BOX_TESTING.md) already cover EP/BVA. [Follow-up](kyle/BROWSER_FOLLOWUP.md) adds eight actual browser executions. | 18 planned: 13 pass, 1 fail, 4 blocked. Simulated-service scope and executor attribution explicit. |
| White-box statement, branch, loop testing where applicable; at least four automated cases; results and coverage | [White-box report](kyle/WHITE_BOX_TESTING.md), 37 component cases, coverage; zero/one/multiple collection iterations cover applicable loops. | Evidence present; App statement 97.97%, branch 98.64%. Coverage is not proof of correctness. |
| At least two defect reports with ID/title, related test/review, environment, steps/location, expected/actual, severity/priority, status | [CQ-D001/CQ-D002](bashir/docs/DEFECT_REPORTS.md). | Required fields present; corrections and local retests preserved; live closure pending. |
| At least three focused AI uses with complete prompt, activity, context, response use and decisions | [Four actual activities](kyle/AI_TESTING_LOG.md), [Kyle's decisions](kyle/REVIEW_DECISIONS.md), [Bashir's transparency](bashir/docs/Myparts.md). | Evidence present; actual prompts/limits preserved. New follow-up awaits partner review; no fabricated decisions. |
| Commits and PRs from both members | [PR #9](https://github.com/ching202/CoinQuest/pull/9), [PR #10](https://github.com/ching202/CoinQuest/pull/10), merged with history retained. | Present. Additional work is proposed for partner review. |
| Presentation: plan, techniques, defects, AI use, results, final quality assessment | [Draft quality assessment](FINAL_QUALITY_ASSESSMENT.md) provides the evidence-based conclusion. | Slides and joint review/rehearsal remain pending, as requested. |
| Demonstration: running app, executed test, finding, correction/confirmation; both speak/participate | Existing fixture, original failure evidence, component/SQL commands can support the demo. Label simulations. | Joint demonstration/rehearsal pending; prior AI execution is not student participation. |
| Submission: public repository, reports, tests/coverage, defects, AI records, slides, contributions | [Project index](PROJECT_STATUS.md), both packages and this checklist. | Reports/evidence present on working branch; merge reviewed follow-up, add slides, check links and submit. |

## What the assignment does and does not require

It requires at least six designed/executed black-box cases across two techniques, not completion of every one of the team's 18 planned cases. It does not explicitly mandate a live Supabase deployment, 100% coverage, or fixing every finding. Failed/blocked cases must retain their actual outcomes and implications in the quality assessment. The local defect corrections and retests are valid evidence of their stated scope; they do not establish live integration or production readiness.

## Remaining required work

1. Both partners review the new follow-up and final quality assessment, including the BB-18 failure and the four integration blockers.
2. Resolve or explicitly retain the integration limitation; keep ST-03/ST-04 open unless separately agreed corrections are verified.
3. Create the slides and rehearse the required demonstration together. Both partners must speak and participate.
4. Include all final artifacts in the public repository, verify links, and submit through the course process by December 16 at 11:59pm. If attendance exceptions apply, follow the instructor's advance-approval/video/Q&A instructions; none is assumed here.
