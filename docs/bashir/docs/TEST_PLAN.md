# CoinQuest — My Test Plan

**December 8 follow-up:** The first-person six-case record below preserves Bashir's own November executions. Codex later ran eight additional cases at Kyle's request: seven pass, one fail. The team total at that point was **13 passed, 1 failed, 4 blocked**. See [follow-up evidence](../../kyle/BROWSER_FOLLOWUP.md), [requirements checklist](../../REQUIREMENTS_CHECKLIST.md) and [draft assessment](../../FINAL_QUALITY_ASSESSMENT.md). The newer runs are not attributed to Bashir.

**Author:** Bashir Abdulkadir
**Partner:** Kyle Kitching
**Course:** AD361 — Application Testing
**Version:** 3.0
**Original execution update:** November 28, 2026. **Documentation review:** December 8, 2026
**Current status (December 9):** 17 browser cases passed, 1 failed, 0 blocked across disclosed environments. The four latest passes use real local Supabase and are attributed to Codex at Kyle's request. Hosted verification and final joint work remain pending. See [local integration](../../kyle/LOCAL_INTEGRATION.md).

## 1. My application and baseline

I am testing CoinQuest, Kyle's existing gamified student-budgeting
application. It uses React, Vite, CSS, and Supabase/PostgreSQL.

The dashboard displays profiles, transactions, financial analytics,
quests, achievements, and savings goals. Its quest-completion action
awards XP.

My original planning baseline was CoinQuest-main.zip, identifying
commit ae78c7005733e36c0e08c5d921938a7873c3181a.

My later automated review and browser-fixture baseline is:

6582a3bc0e90a158b6428b7af431c150f9706012

The fixture setup preserves the corrected App.jsx at 6582a3b and supplies synthetic,
read-only service responses. It is documented in ../browser-harness/.

I use these expected rules in my financial and achievement cases:

- Net balance equals income minus expenses.
- Savings rate is rounded to a whole percentage.
- An achievement unlocks when profile XP reaches its threshold.

Other proposed rules and live database behavior still require appropriate
team review and verification. Code alone does not establish requirements.

## 2. My test objectives

- Check dashboard values against the supplied transaction records.
- Compare financial calculations with independently calculated results.
- Test achievement behavior below, at, and above an XP threshold.
- Investigate quest-completion and incomplete-record defects.
- Preserve original failures and record correction/retest evidence.
- Report executed, failed, blocked, and unverified work accurately.

My broader planned checks also cover savings progress, quest persistence,
empty data, and failure handling. All 18 designed cases now have an observed outcome; BB-18 failed.

## 3. My scope

| Area | Planned coverage | Current position |
| --- | --- | --- |
| Financial analytics | Positive, zero, and negative net balances. | BB-01, BB-02, and BB-03 passed. |
| Achievement thresholds | XP below, at, and above threshold 100. | BB-09, BB-10, and BB-11 passed with simulated service data. |
| Quest completion | Rewards, completion records, retries, and failures. | Real local API and browser saves/persistence/rollback now pass; hosted verification remains pending. |
| Savings goals | Progress below, at, and above the target. | BB-12/13/14 passed in the [December 8 follow-up](../../kyle/BROWSER_FOLLOWUP.md); zero-target ST-04 remains open. |
| Empty/error responses | Empty records and failed retrieval. | BB-04/05 passed; BB-18 failed the proposed ST-03 visible-error requirement in the December 8 follow-up. |
| Defect management | Original evidence, corrections, status, and retesting. | Two reports updated; live verification pending. |

I do not include nonexistent login, transaction-entry, or goal-entry forms.
I do not claim comprehensive security, load, or cross-browser testing.

The application's multiple-user behavior and database access policies
require separate assessment.

## 4. My environment and tools

| Item | Recorded setup |
| --- | --- |
| Operating system | Windows 11 Version 26H2, Build 26300.10075. |
| Browser | Google Chrome 158.0.8127.38, 64-bit, as recorded during the testing session. |
| Terminal | Windows PowerShell 5.1. |
| Node and npm used for my automated rerun | Node v25.2.1 and npm v11.6.2. |
| Ordinary local application | Started from CoinQuest-kyle-review/frontend using npm run dev; observed at localhost:5173. |
| Browser fixture mode | Started using npm exec -- vite --config browser-tests/vite.config.mjs; served at 127.0.0.1:5180. |
| Fixture data | Synthetic records selected by case ID; page reload resets the selected dataset. |
| Automated tools | ESLint, Vitest with coverage, local PGlite SQL tests, and Vite build. |
| Documentation | Markdown reports, screenshots, Git commits, and pull requests. |
| Shared repository | https://github.com/ching202/CoinQuest |
| My branch and PR | docs/bashir-testing; PR #9. |
| Kyle's correction branch and PR | tests/kyle-static-whitebox; PR #10. |

Node v25.2.1 is outside the project's declared supported versions and
produced unsupported-engine warnings. My automated checks passed, but
this limitation remains recorded.

Installation also reported eleven dependency vulnerabilities:
four moderate and seven high. These need assessment; I have not changed
dependencies as part of this review.

Earlier dependency-download failures occurred in the assistant workspace.
They are historical limitations, not evidence that my later local browser
runs were blocked.

## 5. My test approach

### Test planning and data preparation

I designed cases around the existing application's visible behavior.
I recorded expected results before comparing them with the observed UI.

My original BB-01 observation used the ordinary application's displayed
dataset. Its data-service type and record IDs remain unconfirmed.

For five additional cases, I used a clearly labeled simulated read-only
service around the unchanged corrected App.jsx at 6582a3b. I selected each fixture separately,
allowed the page to reload, and inspected the actual dashboard or
achievement card.

No live database writes were required for those fixture cases.

### Black-box testing

I prepared eighteen cases and used two required techniques:

- Equivalence partitioning for positive, zero, and negative balances.
- Boundary value analysis for achievement XP 99, 100, and 101 around
  a threshold of 100.

I executed these six distinct cases:

| Case | Technique | Observed result | Status |
| --- | --- | --- | --- |
| BB-01 | Equivalence partitioning | Income 150, expenses 20, net 130, savings rate 87%. | Pass |
| BB-02 | Equivalence partitioning | Income 500, expenses 500, net 0, savings rate 0%. | Pass |
| BB-03 | Equivalence partitioning | Income 100, expenses 150, net -50, savings rate -50%. | Pass |
| BB-09 | Boundary value analysis | XP 99; threshold 100; achievement Locked. | Pass |
| BB-10 | Boundary value analysis | XP 100; threshold 100; achievement Unlocked. | Pass |
| BB-11 | Boundary value analysis | XP 101; threshold 100; achievement Unlocked. | Pass |

I also replayed BB-01 in fixture mode. I count it once rather than treating
the replay as another distinct case.

My original execution totals were eighteen designed, six executed, six passed, zero failed,
and twelve then blocked. The December 8 team totals were thirteen passed, one failed, and four blocked. The subsequent local integration run gives seventeen passed, one failed and zero blocked.

Detailed records are in BLACK_BOX_TESTING.md. Screenshots are in
../evidence/browser/. The fixture runs demonstrate browser UI behavior
with simulated data, not live Supabase integration.

### Defect management

I documented CQ-D001 and CQ-D002 with:

- Defect ID and title.
- Related test or review.
- Environment and code location.
- Reproduction procedure.
- Expected and actual results.
- Severity and priority.
- Correction evidence and current status.

Kyle proposed an atomic database completion function for CQ-D001 and
explicit completion-flag handling for CQ-D002.

I preserved the original failure evidence and reran the local automated
checks. Both defects are locally corrected and retested, with my
browser/live confirmation pending. I have not closed them.

### Static and white-box coordination

Kyle leads the static and white-box contribution in PR #10.
His package contains manual review, static-analysis findings, automated
component tests, local SQL tests, and coverage evidence.

I reran the following commands at the recorded correction baseline:

- npm run lint — passed.
- npm run test:coverage — 37 component tests passed.
- npm run test:database — 18 local SQL tests passed.
- npm run build — passed.

These results remain separate from my six browser cases. The component
tests use a simulated service, and the SQL tests use local PGlite.
Neither establishes live database integration or concurrency behavior.

### AI assistance and reporting

AI helped draft and organize documentation, investigate the original
source, prepare the browser fixture setup, and compare screenshot values
with expected results.

I ran the local commands and supplied the browser screenshots.
I will keep actual prompts, response use, and review decisions accurate.

The team must retain at least three focused AI-use records with the
required context and review details. Kyle reports these in his AI log;
the December 8 review confirmed the [team AI log](../../kyle/AI_TESTING_LOG.md), [review decisions](../../kyle/REVIEW_DECISIONS.md) and recorded attribution.

## 6. My risks and mitigation

| Risk | My response |
| --- | --- |
| Simulated data gives excessive confidence | Identify the service mode and keep live verification separate. |
| Tests alter shared data | Use read-only fixtures; agree on an isolated environment before write tests. |
| Incorrect or unclear expected behavior | Record assumptions and confirm relevant rules with Kyle. |
| Corrected frontend depends on undeployed SQL | Do not treat local passes as deployed quest-completion verification. |
| Unsupported Node version | Record warnings and use a supported version for subsequent validation. |
| Dependency vulnerabilities | Preserve the finding for assessment without silently changing the baseline. |
| Stale or conflicting documents | Keep README, plan, execution report, and defect statuses consistent. |
| Unexecuted tests are overlooked | Preserve dated blocked records and new local pass evidence; disclose BB-18 and hosted verification limits. |

ST-03, failed-read feedback, and ST-04, zero-target savings handling,
remain open according to Kyle's review decisions.

## 7. My entry criteria

For each test, I require:

- Access to the intended source baseline.
- A working application or appropriate test runner.
- The case's defined dataset or failure condition.
- Expected results and an identified evidence location.
- A safe environment appropriate to the operation.

These conditions were sufficient for the six recorded browser cases
within their stated scope. The later follow-up met setup criteria for eight more; the last four cases now have a verified local integration environment, with hosted scope still unverified.

## 8. My exit criteria and current status

| Criterion | Current status |
| --- | --- |
| Test plan includes all required planning categories. | Documentation reviewed in PR #9; see the [review record](../../reviews/2026-12-08-pr9-review.md). |
| At least six black-box cases executed across two techniques. | Six executed and passed; simulated-service scope disclosed. |
| At least two defect reports include the required fields. | Written and updated with local retest evidence. |
| Corrections and unresolved risks have clear dispositions. | Local correction evidence retained; live verification and open findings disclosed. |
| Actual AI-use records are complete and linked. | Team log, decisions and Bashir's transparency record checked and linked; actual prompts preserved. |
| My repository contributions are recorded. | Commits in PR #9 and contribution summaries checked; PR #10 already merged. |
| Both partners participate in presentation and demonstration. | Pending shared work. |

I do not claim that the entire project is complete merely because the
minimum browser-case count is recorded. Remaining risks, blocked cases,
and shared deliverables must be addressed in the final assessment.

## 9. My deliverables and schedule

### Recorded deliverables

- This test plan.
- Equivalence partitioning and boundary value design tables.
- Eighteen specified black-box cases.
- Six browser execution records and screenshot evidence.
- Two defect reports with original and local retest evidence.
- Reproducible browser fixture tooling.
- AI transparency documentation, cross-checked with the team records in the December 8 review.

### Recorded repository milestones

| Commit | Contribution |
| --- | --- |
| 9aff352 | Initial testing documentation. |
| f6c3f8f | Defect retest results and project progress. |
| 1782bc1 | BB-01 browser execution record. |
| 8a5d25d | BB-01 screenshots and environment details. |
| 4e41de6 | Six browser cases, screenshots, and fixture setup. |
| 700813e | README browser-testing progress update. |

These commit references record contributions, not completed-hour claims.

### Remaining work schedule

| Session | Planned work | Estimated time |
| --- | --- | --- |
| 1 | Check document consistency, AI records, and contribution summary. | 1 hour |
| 2 | Agree with Kyle on unresolved findings and pending live verification. | 1 hour |
| 3 | Prepare slides and divide presentation/demo roles. | 1–2 hours |
| 4 | Rehearse, verify repository links, and submit the required URL. | 1 hour |

These are planning estimates. I will confirm the submission deadline and
presentation arrangements with Kyle and Canvas.

## 10. My final quality position

The tested financial and achievement UI behavior matched expectations
for six recorded cases. Five new cases used a simulated read-only service,
and the optional BB-01 replay used the same fixture mode.

I cannot conclude that the live application is fully ready from these
results. The SQL migration dependency, live integration verification,
the recorded BB-18 failure, open findings, and remaining shared deliverables
are explicitly retained for the final project assessment.

## Local integration environment amendment — December 9

Kyle approved a disposable local Supabase environment after hosted dashboard connection failures. Run [the pinned local setup](../../../local-demo/README.md). Entry criteria: Docker and the local stack ready, unchanged correction installed, synthetic fixture selected, and real App loaded with the local banner. Exit criteria: compare browser outcome after refresh with independently inspected stored data, preserve error evidence, and restore the normal DEMO fixture. Four browser cases and eight API tests pass; their execution is Codex-assisted and awaits partner review. Local schema/access rules, experimental CLI runtime and Windows listener behavior are disclosed setup limitations; they do not establish hosted security or production readiness.
