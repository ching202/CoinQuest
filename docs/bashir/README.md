# CoinQuest — My Final Project Sections

**December 8 follow-up:** The first-person six-case record below preserves Bashir's own November executions. Codex later ran eight additional cases at Kyle's request: seven pass, one fail. The current team total is **13 passed, 1 failed, 4 blocked**. See [follow-up evidence](../kyle/BROWSER_FOLLOWUP.md), [requirements checklist](../REQUIREMENTS_CHECKLIST.md) and [draft assessment](../FINAL_QUALITY_ASSESSMENT.md). The newer runs are not attributed to Bashir.

**Latest personal rerun:** [PR #12 record](docs/PERSONAL_RERUN.md) reports my repeats of all 14 available browser cases and the automated suites on three snapshots. PRs #11/#12 are merged. See the [independent December 9 audit](../reviews/2026-12-09-final-audit.md). Earlier execution records below remain historical.

**Bashir Abdulkadir | Partner: Kyle Kitching | AD361**

My assigned sections are test planning, black-box testing, and defect
documentation for Kyle's existing CoinQuest application.


## My files

1. [My test plan](docs/TEST_PLAN.md)
2. [My black-box testing](docs/BLACK_BOX_TESTING.md)
3. [My defect reports](docs/DEFECT_REPORTS.md)
4. [My AI transparency and review checklist](docs/Myparts.md)
5. Original diagnostic evidence:
   [observations](evidence/source_verification.json) and
   [runner](evidence/verify_source.cjs).
6. [My browser execution summary](docs/BROWSER_EXECUTION_UPDATE.md)
7. [Browser fixture setup](browser-harness/README.md)
8. [Partner contribution summary](docs/CONTRIBUTIONS.md)

## My completed work

I prepared my test plan, equivalence partitioning and boundary value
analysis tables, 18 black-box test cases, and two defect reports.

I committed my documentation as 9aff352, pushed the
docs/bashir-testing branch, and opened PR #9.

I also reran Kyle's automated checks at commit
6582a3bc0e90a158b6428b7af431c150f9706012:

- ESLint passed.
- All 37 component tests passed.
- All 18 local SQL tests passed.
- The production build passed.

My run used Windows PowerShell 5.1, Node v25.2.1, and npm v11.6.2.
Node produced unsupported-engine warnings. Installation also reported
11 dependency vulnerabilities: 4 moderate and 7 high. These limitations
need assessment; I have not changed dependencies to address them.

I executed six distinct browser cases, and all six passed:
BB-01, BB-02, and BB-03 used equivalence partitioning;
BB-09, BB-10, and BB-11 used boundary value analysis.

The five new cases and optional BB-01 replay used a simulated
read-only service around the unchanged corrected App.jsx at 6582a3b. BB-01 is counted
once. Twelve cases were blocked in my November record; four remain blocked after the separately attributed follow-up.

I included screenshots, execution records, and the reproducible
fixture setup in commit 4e41de6, pushed to PR #9. These browser
results do not establish live Supabase integration.
## My defect status

Kyle proposed corrections for CQ-D001 and CQ-D002 in PR #10.
My local automated rerun passed.

Both defects are locally corrected and retested, with browser
confirmation and live integration verification pending. I have
preserved the original failure evidence and have not closed the reports.

According to Kyle's handoff, the SQL migration has not been deployed
to Supabase, and the corrected frontend depends on it.

ST-03, failed-read feedback, and ST-04, zero-target savings handling,
remain open.

## My remaining work

Bashir's six-case minimum is documented. The combined follow-up totals are 13 pass, 1 fail, 4 blocked. My README link, test plan, contribution record and team AI links were reconciled in the December 8 review; see [current shared status](../PROJECT_STATUS.md).

1. Agree with Kyle on priority cases and record results or explicit deferrals for the four remaining integration cases.
2. Complete browser/live confirmation of corrected quest behavior if an appropriate integration environment is available; otherwise retain the limitation.
3. Keep CQ-D001/CQ-D002 locally corrected and retested, with live verification pending; ST-03/ST-04 remain open.
4. Prepare and deliver the shared presentation and demonstration, then check the final submission.

My browser observations and automated rerun remain separate evidence. No additional case is marked passed by this documentation update.

## AI transparency

AI helped draft and organize my documentation and performed the
original simulated source diagnostics. I personally ran the automated
commands listed above and supplied their terminal output.

I am reviewing the generated work and recording my own observations.
I will not claim browser testing, live verification, or review decisions
that I have not completed.

## Team responsibilities

I lead test planning, black-box testing, and defect documentation.
Kyle leads static and white-box testing and the proposed corrections.
We share review, presentation, and demonstration responsibilities.

My work is reviewed in [PR #9](https://github.com/ching202/CoinQuest/pull/9). Kyle's testing and correction package was approved by me and merged through [PR #10](https://github.com/ching202/CoinQuest/pull/10). See [the shared status](../PROJECT_STATUS.md) for remaining work.
