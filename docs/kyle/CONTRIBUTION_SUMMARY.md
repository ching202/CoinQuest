# Partner contribution summary

Working record for the final project; presentation work is deferred until both partners are ready. Existing app: CoinQuest, originally created by Kyle Kitching. Final due December 16, 2026 at 11:59pm, as supplied in the assignment.

| Area | Lead | Current evidence/status |
| --- | --- | --- |
| Test planning | Bashir3355 | Plan reviewed in [PR #9](https://github.com/ching202/CoinQuest/pull/9); required planning categories present |
| Black-box testing | Bashir3355 | 18 designed cases; Bashir's six passes preserved; Codex follow-up at Kyle's request adds seven passes/one failure; combined 13 passed, 1 failed, 4 blocked |
| Defect documentation | Bashir3355 | CQ-D001/CQ-D002 updated with original failures and local retest evidence; browser/live quest confirmation pending |
| Static testing | Kyle / ching202 | Guided App.jsx comparison, four findings and successful ESLint; Kyle accepted two fixes and retained ST-03/ST-04 as open |
| White-box testing | Kyle / ching202 | Real-component test suite, original 28 pass/2 fail, corrected 37 pass, coverage; code/tests prepared and executed with AI assistance |
| Correction/confirmation support | Kyle, with Bashir reviewing | Two local corrections, SQL proposal and 18 passing local SQL cases; no live deployment |
| AI-assisted testing | Kyle coordinating | Four actual activities/prompts, selected explanation and explicit review decisions recorded; see REVIEW_DECISIONS.md |
| Repository collaboration | Both | Bashir's contribution is reviewed in PR #9; Kyle's [PR #10](https://github.com/ching202/CoinQuest/pull/10) was approved by Bashir and merged; both partners retain commit history |
| Presentation and demonstration | Both | Still to prepare; both partners must speak and participate |

## Kyle's observed participation

Kyle chose the existing app, clarified roles, requested guided static/white-box work, requested visible test demonstrations, supplied demonstration output, selected the AI-drafted XP explanation, restored/opened Supabase for read-only schema inspection, requested a database walkthrough, and directed preparation of his GitHub contribution.

The assistant wrote the proposed implementation, tests and documents and executed the recorded commands. Kyle subsequently completed the guided source comparison and explicitly accepted both fixes while leaving ST-03/ST-04 open. The exact decision and review scope are in REVIEW_DECISIONS.md. Assistant command execution remains attributed to the assistant.

## Handoff and remaining shared work

Bashir approved PR #10 and updated his defect records. The December 8 review verified his six browser cases, AI links and contribution record, and reran 37 component/18 local SQL cases, lint and build successfully. This later verification and documentation cleanup were performed by Codex at Kyle's request; Bashir's own earlier execution remains separately attributed.

1. Agree on remaining case execution or explicit deferrals and resolve or retain the live integration limitation.
2. Review the draft final quality assessment, then prepare the presentation and demonstration together.
3. Check final submission links and submit by the assignment deadline.

See [current shared status](../PROJECT_STATUS.md), [the review record](../reviews/2026-12-08-pr9-review.md) and [Bashir's detailed contribution record](../bashir/docs/CONTRIBUTIONS.md).

Bashir retains ownership of black-box execution and defect records. A passing component test is not a substitute for his browser case results. ST-03 and ST-04 remain open by Kyle's decision.

December 8 follow-up: [eight additional cases](BROWSER_FOLLOWUP.md), seven pass/one fail (ST-03), executed by Codex at Kyle's request. See [requirements alignment](../REQUIREMENTS_CHECKLIST.md) and [draft assessment](../FINAL_QUALITY_ASSESSMENT.md).

## Latest shared review

Bashir's [PR #12 personal rerun](../bashir/docs/PERSONAL_RERUN.md) reports automated checks at three snapshots and repeats of all 14 available browser cases. He merged #11 and #12. The [December 9 audit](../reviews/2026-12-09-final-audit.md) independently reproduces the automated results at Kyle's request; these runs remain attributed to Codex. Kyle confirms that combining separately recorded presentation sections is instructor-approved. Actual slides, both partners' speaking/demo participation and final submission remain pending.
