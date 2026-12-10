# Partner Contribution Summary

**Latest team update (December 9):** Four real local Supabase browser cases now pass, giving **17 passed, 1 failed, 0 blocked** across the recorded environments. Codex executed these at Kyle's request; they are not Bashir's personal reruns. Hosted verification remains pending. [Evidence and limits](../../kyle/LOCAL_INTEGRATION.md).

**December 8 follow-up:** The first-person six-case record below preserves Bashir's own November executions. Codex later ran eight additional cases at Kyle's request: seven pass, one fail. The team total at that point was **13 passed, 1 failed, 4 blocked**. See [follow-up evidence](../../kyle/BROWSER_FOLLOWUP.md), [requirements checklist](../../REQUIREMENTS_CHECKLIST.md) and [draft assessment](../../FINAL_QUALITY_ASSESSMENT.md). The newer runs are not attributed to Bashir.

**Project:** CoinQuest — AD361 Final Project
**Partners:** Bashir Abdulkadir and Kyle Kitching
**Execution record:** November 28, 2026. **Documentation reconciliation:** December 8, 2026

CoinQuest is an existing application originally created by Kyle.
This summary updates the earlier contribution record to include
Bashir's completed browser executions and documentation updates.

## Responsibilities and progress

| Area | Lead | Current evidence/status |
| --- | --- | --- |
| Test planning | Bashir | Updated plan reviewed in PR #9; all required planning categories present. |
| Black-box testing | Bashir | 18 designed cases; six distinct browser cases passed across equivalence partitioning and boundary value analysis; twelve cases remain blocked. |
| Defect documentation | Bashir | CQ-D001 and CQ-D002 retain original evidence and local retest results; live verification remains pending. |
| Static testing | Kyle | Guided App.jsx review, four findings, and successful ESLint. Kyle accepted two corrections and retained ST-03/ST-04 as open. |
| White-box testing | Kyle | AI-assisted component tests, original 28 passed/2 failed, corrected 37 passed, and coverage evidence. |
| Correction and SQL testing | Kyle | Two proposed local corrections and 18 passing local SQL cases; no live deployment claimed. |
| Local automated rerun | Bashir | Personally reran lint, 37 component tests, 18 SQL tests, and build successfully. |
| AI transparency | Both | Kyle's four activity records and review decisions; Bashir's actual assistance history and execution attribution. |
| Repository collaboration | Both | Bashir's documentation/evidence commits in PR #9 and Kyle's implementation/testing contribution in PR #10. |
| Presentation and demonstration | Both | Pending; both partners must speak and participate. |

## My contributions — Bashir

I prepared and updated the test plan, test-design artifacts,
eighteen black-box cases, and two defect reports.

I ran six distinct browser cases:

- BB-01, BB-02, BB-03: equivalence partitioning.
- BB-09, BB-10, BB-11: boundary value analysis.

All six matched the expected results. I supplied screenshots,
recorded actual results, and pushed the evidence and reproducible
fixture setup in commit 4e41de6.

The five new cases and optional BB-01 replay used a simulated
read-only service around the unchanged corrected App.jsx at 6582a3b. I counted BB-01
once. These results do not establish live Supabase integration.

I personally reran Kyle's automated checks at commit
6582a3bc0e90a158b6428b7af431c150f9706012. All 37 component
tests and 18 local SQL tests passed; lint and build passed.
My reports retain the Node engine warnings and dependency findings.

My PR #9 also includes these progress updates:

- f6c3f8f: defect retest documentation.
- 8a5d25d: original BB-01 screenshot evidence.
- 4e41de6: six browser cases and fixture evidence.
- 700813e: README progress.
- a135ed9: updated test plan.
- 98a284a: updated AI transparency record.

## Kyle's contributions and AI attribution

Kyle supplied the existing application, led the static/white-box
work, requested guided demonstrations and database explanations,
and recorded his correction-review decisions.

His package preserves original failures, corrected component tests,
local SQL tests, coverage, and the proposed database migration.

AI prepared implementation, testing code, and documentation and ran
Kyle's earlier recorded checks. Kyle's guided review and decisions
are attributed separately. My later local rerun was performed by me.

AI also substantially assisted my documentation, original source
diagnostics, and browser fixture setup. My actual command execution
and browser observations remain distinguished from AI-generated work.

## Remaining shared work

1. Retain the [December 8 review](../../reviews/2026-12-08-pr9-review.md) and recheck final submission links after presentation artifacts are added.
2. Keep both partners' required deliverables accessible in the
   final submission.
3. Resolve or explicitly document the migration dependency,
   pending live verification, and remaining risks.
4. Keep CQ-D001/CQ-D002 live confirmation pending and retain
   ST-03/ST-04 as open unless verified corrections are made.
5. Prepare the final quality assessment, slides, and demonstration.
6. Both partners speak and participate in the presentation/demo.
7. Confirm the Canvas deadline and submit the public repository URL.

Neither local automated passes nor simulated-service browser passes
establish live defect closure. This summary does not claim that the
presentation, deployment, or final submission is complete.

## Pull requests

- Bashir: https://github.com/ching202/CoinQuest/pull/9
- Kyle: https://github.com/ching202/CoinQuest/pull/10 (approved by Bashir and merged).
Current shared status: [PROJECT_STATUS.md](../../PROJECT_STATUS.md). The December 8 cleanup/reverification was performed with Codex at Kyle's request and does not add personal execution claims for either student.

## Latest personal rerun contribution

[PR #12](https://github.com/ching202/CoinQuest/pull/12) adds my [personal rerun record](PERSONAL_RERUN.md) for PR #9/#10/#11 snapshots and all 14 available fixture cases. Both #11 and #12 are merged. This preserves the initial Codex execution attribution and does not add distinct cases. The [December 9 independent audit](../../reviews/2026-12-09-final-audit.md) is a separate Codex run at Kyle's request.
