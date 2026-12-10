# CoinQuest — My Black-Box Testing

**Author:** Bashir Abdulkadir

**Project:** CoinQuest — AD361 final project

**Original design baseline:** Supplied CoinQuest-main.zip; see TEST_PLAN.md for source identity.

**Bashir's November record:** Six distinct browser cases passed: BB-01, BB-02, BB-03, BB-09, BB-10, BB-11; twelve were blocked. Five new cases used the simulated-service page. **Historical combined status (December 8):** Codex executed eight additional cases at Kyle's request; totals are **13 passed, 1 failed, 4 blocked** across 18 planned cases. See [follow-up evidence and attribution](../../kyle/BROWSER_FOLLOWUP.md).


## December 9 local integration update

Codex, at Kyle's request, executed BB-06/07/08/17 against real local Supabase and PostgreSQL with disposable synthetic data. All four passed. The current distinct-case total is **17 passed, 1 failed, 0 blocked**, across the recorded environments. These are not Bashir's personal executions or hosted Supabase confirmations. [Setup, observed results, screenshots, database evidence and limits](../../kyle/LOCAL_INTEGRATION.md).

## Latest personal replay

Bashir's merged [PR #12 record](PERSONAL_RERUN.md) reports personally replaying all 14 available cases: the same 13 passes and BB-18 failure. It adds no distinct cases. The original screenshots and Codex follow-up observations below retain their original executor attribution; no new screenshot from the personal rerun is claimed.

## My execution status

I first observed BB-01 using the ordinary local application and supplied dashboard/transaction screenshots. I later ran the fixture page in my browser and supplied screenshots for BB-02, BB-03, BB-09, BB-10, and BB-11. The expected dashboard calculations and XP achievement states matched the visible results.

I also supplied an optional BB-01 fixture replay. I count BB-01 once, not twice. Three executed cases use equivalence partitioning and three use boundary value analysis. The screenshots establish actual browser rendering with the stated data, not just successful fixture verification or component-test output.

The fixture mode imports Kyle's unchanged corrected App.jsx at 6582a3b and replaces its service with read-only synthetic responses. I disclose this isolation explicitly. It does not verify Supabase connectivity, permissions, deployment, persistence, concurrency, or corrected quest completion. Twelve other cases were blocked at that time; their current follow-up dispositions are recorded below.

The original four AI-executed source diagnostics are preserved separately. They do not add to my browser case count.

## My requirements and setup

I compare displayed income and expenses with the transaction list. For BB-01, I independently calculate $7.50 + $12.50 = $20.00, $150.00 - $20.00 = $130.00, and round(($130.00 / $150.00) × 100) = 87%. I recorded the screenshot result after opening the application; I did not personally seed that dataset or verify database record IDs.

For the five new executed cases, I used the supplied local fixture data and compared the visible outputs with the designed financial/achievement rules. For the remaining blocked cases, I will agree on the needed controlled setup with Kyle. Monetary values here describe stored test records, not nonexistent input forms. I will use an approved isolated service or a clearly identified browser mock, reset fixtures between independent runs, and identify the data source in my evidence. The fixture runs did not modify shared data. I will not modify shared data just to obtain expected results.

| Environment field | Recorded information |
| --- | --- |
| Browser URL for BB-01 | http://localhost:5173/ |
| Operating system | Windows 11 Version 26H2 (Build 26300.10075). |
| Browser | Google Chrome 158.0.8127.38 (64-bit), confirmed by my supplied version-page screenshot. |
| Browser-served source commit | 6582a3bc0e90a158b6428b7af431c150f9706012, attributed using my supplied serving-folder history and Git output; only generated report changes listed. |
| Data source | Records displayed successfully; real-service versus mock and fixture IDs not yet confirmed. |
| Browser evidence date | Screenshots supplied November 27, 2026 Pacific; exact capture time not independently verified. |
| BB-01 screenshot names | [BB01-dashboard.png](../evidence/browser/BB01-dashboard.png) and [BB01-transactions.png](../evidence/browser/BB01-transactions.png), packaged from my original shared images. |
| Separate automated baseline | I reran component/SQL checks at 6582a3bc0e90a158b6428b7af431c150f9706012. Their results remain separate from browser observations. |

## Evidence preservation and metadata limits

The package includes my two original BB-01 screenshots, its optional fixture replay, the five additional case screenshots, and the reproducible harness. The original ordinary-page data service/record IDs remain unconfirmed; the later fixture runs are explicitly synthetic. Source identity is linked through my terminal history and the harness baseline check rather than embedded Git metadata inside each screenshot.

My original operating-system/browser version screenshot was supplied November 27. I have not claimed a fresh browser-version measurement for every November 28 run. See the evidence index for original image names and integrity hashes.

## 1. My equivalence partitions

| ID | Input/state group | Representative | Related case |
| --- | --- | --- | --- |
| EP-01 | Income exceeds expenses | 150 income, 20 expenses | BB-01 |
| EP-02 | Income equals expenses | 500 income, 500 expense | BB-02 |
| EP-03 | Expenses exceed positive income | 100 income, 150 expense | BB-03 |
| EP-04 | Income is zero | No income, 50 expense | BB-04 |
| EP-05 | Successful empty transaction data | Empty list | BB-05 |
| EP-06 | Completed quest record | completed=true | BB-15 |
| EP-07 | Incomplete quest record | completed=false | BB-16 |
| EP-08 | Data retrieval failure | Controlled transactions error | BB-18 |

I keep failed retrieval separate from a successful empty response because their meanings differ.

## 2. My boundary design

| ID | Boundary and assumed rule | Below | At | Above | Cases |
| --- | --- | --- | --- | --- | --- |
| BV-01 | First level increase at 100 total XP | 99 XP → level 1 | 100 XP → level 2 | 101 XP → level 2 | BB-06–08 |
| BV-02 | Achievement unlock at 100 XP | 99 → locked | 100 → unlocked | 101 → unlocked | BB-09–11 |
| BV-03 | Savings target $100 | $99 → 99% | $100 → 100% | $101 → capped 100% | BB-12–14 |

I use whole-dollar neighbors for the initial savings display cases because the percentage is displayed as a whole number. If Kyle requires cent-level monetary boundaries, I will add $99.99/$100.00/$100.01 with an agreed rounding rule rather than claim that the displayed integer distinguishes them.

## 3. My test cases

For each fixture execution, I selected the named case and let the page reload/reset its dataset, then inspected the real dashboard/profile/achievement outputs. BB-01’s original ordinary-page run used the existing visible dataset. The individual records distinguish actual execution from planned blocked procedures.

### BB-01 — Positive balance


- **Technique:** Equivalence partitioning.
- **Test data:** One income transaction of $150.00 and two
  expense transactions of $7.50 and $12.50.
- **Steps:** I opened CoinQuest and compared its transaction
  list with the dashboard totals and financial analytics.
- **Expected result:** Income $150.00; expenses $20.00;
  net balance $130.00; savings rate 87%; one income
  transaction and two expense transactions.
- **Actual result:** I observed all the expected values
  in the browser.
- **Status:** Pass.
- **Evidence:** [Dashboard](../evidence/browser/BB01-dashboard.png) and [transactions](../evidence/browser/BB01-transactions.png). These are unchanged copies of my supplied screenshots.
- **Environment:** Windows 11 Version 26H2 (Build 26300.10075); http://localhost:5173/ served from CoinQuest-kyle-review/frontend.
- **Browser:** Google Chrome 158.0.8127.38 (64-bit).
- **Source commit:** 6582a3bc0e90a158b6428b7af431c150f9706012, attributed from my terminal history and Git check.
- **Local changes:** Git listed regenerated test/coverage reports only.
- **Data-service identification:** Original ordinary-page service remains unconfirmed. The later [fixture replay](../evidence/browser/BB01-fixture-replay.png) used a simulated read-only service and reproduced the same financial values. I count this as a repeat of BB-01, not another case.

### BB-02 — Equal income and expenses

- **Technique:** Equivalence partitioning.
- **Test data:** Income $500.00; expenses $500.00.
- **Steps:** I selected BB-02 in the fixture selector, waited for the page to reload, and compared the dashboard totals and analytics.
- **Expected result:** Income $500.00; expenses $500.00; net $0.00; savings rate 0%.
- **Actual result:** The browser showed income $500.00, expenses $500.00, net $0.00, and savings rate 0%.
- **Status:** Pass.
- **Execution date:** November 28, 2026 Pacific; screenshot supplied during this session.
- **Environment:** Windows 11 Version 26H2 (Build 26300.10075); Chrome 158.0.8127.38 as last recorded in this session; exact versions were not separately recaptured for each fixture run.
- **Source baseline:** 6582a3bc0e90a158b6428b7af431c150f9706012 plus the browser-tests overlay preserved in ../browser-harness/.
- **Service mode:** Browser UI with simulated read-only service; no live Supabase calls or database writes.
- **URL:** http://127.0.0.1:5180/browser-tests/index.html?case=BB-02
- **Evidence:** [BB-02 screenshot](../evidence/browser/BB02-equal-balance.png).

### BB-03 — Negative balance

- **Technique:** Equivalence partitioning.
- **Test data:** Income $100.00; expenses $150.00.
- **Steps:** I selected BB-03, waited for the fixture reload, and read the dashboard and transaction list.
- **Expected result:** Income $100.00; expenses $150.00; net $-50.00; savings rate -50%.
- **Actual result:** The browser showed income $100.00, expenses $150.00, net $-50.00, and savings rate -50%.
- **Status:** Pass.
- **Execution date:** November 28, 2026 Pacific; screenshot supplied during this session.
- **Environment:** Windows 11 Version 26H2 (Build 26300.10075); Chrome 158.0.8127.38 as last recorded in this session; exact versions were not separately recaptured for each fixture run.
- **Source baseline:** 6582a3bc0e90a158b6428b7af431c150f9706012 plus the browser-tests overlay preserved in ../browser-harness/.
- **Service mode:** Browser UI with simulated read-only service; no live Supabase calls or database writes.
- **URL:** http://127.0.0.1:5180/browser-tests/index.html?case=BB-03
- **Evidence:** [BB-03 screenshot](../evidence/browser/BB03-negative-balance.png).

### BB-04 — Zero income

- **Technique:** Equivalence partitioning.
- **Test data:** Income none; expense 50.
- **Steps:** I load the prepared data and inspect savings rate and net balance.
- **Expected result:** Income $0.00; expense $50.00; net $-50.00; savings rate 0% under the proposed zero-income rule; no NaN/Infinity.
- **Actual result (December 8 follow-up):** Income $0.00, expenses $50.00, net $-50.00, savings rate 0%.
- **Status:** Pass.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

### BB-05 — Empty transactions

- **Technique:** Equivalence partitioning.
- **Test data:** transactions is an empty list.
- **Steps:** I load a successful empty response and read totals/counts.
- **Expected result:** Income, expenses, and net are $0.00; rate 0%; both transaction counts are zero.
- **Actual result (December 8 follow-up):** All totals $0.00, rate 0%, income/expense counts both 0.
- **Status:** Pass.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

### BB-06 — Below first level boundary

- **Technique:** Boundary value analysis.
- **Test data:** Profile XP 98, level 1; available quest reward 1.
- **Steps:** I click Complete Quest once and reload after success.
- **Expected result:** XP 99, level 1; quest remains completed after reload.
- **Actual result (December 9):** 99 XP, level 1 and one true completion persisted after reload.
- **Status:** Pass in the local Supabase environment; hosted verification remains pending.
- **Execution environment/commit/evidence:** Codex at Kyle's request; unchanged corrected App, real local API/PostgreSQL and synthetic records. [Full evidence and reproduction](../../kyle/LOCAL_INTEGRATION.md).

### BB-07 — At first level boundary

- **Technique:** Boundary value analysis.
- **Test data:** Profile XP 99, level 1; available quest reward 1.
- **Steps:** I click Complete Quest once and reload after success.
- **Expected result:** XP 100, level 2; one completion record; quest appears in Completed Quests.
- **Actual result (December 9):** 100 XP, level 2 and one true completion persisted after reload; the completed card was visible.
- **Status:** Pass in the local Supabase environment; hosted verification remains pending.
- **Execution environment/commit/evidence:** Codex at Kyle's request; unchanged corrected App, real local API/PostgreSQL and synthetic records. [Full evidence and reproduction](../../kyle/LOCAL_INTEGRATION.md).

### BB-08 — Above first level boundary

- **Technique:** Boundary value analysis.
- **Test data:** Profile XP 100, level 2; available quest reward 1.
- **Steps:** I click Complete Quest once and reload after success.
- **Expected result:** XP 101, level 2; reward applied once.
- **Actual result (December 9):** 101 XP, level 2 and one true completion persisted after reload.
- **Status:** Pass in the local Supabase environment; hosted verification remains pending.
- **Execution environment/commit/evidence:** Codex at Kyle's request; unchanged corrected App, real local API/PostgreSQL and synthetic records. [Full evidence and reproduction](../../kyle/LOCAL_INTEGRATION.md).

### BB-09 — Below achievement threshold

- **Technique:** Boundary value analysis.
- **Test data:** Profile XP 99; Browser Test Badge threshold 100 XP.
- **Steps:** I selected BB-09 and inspected the profile XP and achievement card.
- **Expected result:** Profile XP 99; achievement says Locked.
- **Actual result:** The profile showed 99 XP and the Browser Test Badge showed 100 XP Required and Locked.
- **Status:** Pass.
- **Execution date:** November 28, 2026 Pacific; screenshot supplied during this session.
- **Environment:** Windows 11 Version 26H2 (Build 26300.10075); Chrome 158.0.8127.38 as last recorded in this session; exact versions were not separately recaptured for each fixture run.
- **Source baseline:** 6582a3bc0e90a158b6428b7af431c150f9706012 plus the browser-tests overlay preserved in ../browser-harness/.
- **Service mode:** Browser UI with simulated read-only service; no live Supabase calls or database writes.
- **URL:** http://127.0.0.1:5180/browser-tests/index.html?case=BB-09
- **Evidence:** [BB-09 screenshot](../evidence/browser/BB09-xp99.png).

### BB-10 — At achievement threshold

- **Technique:** Boundary value analysis.
- **Test data:** Profile XP 100; Browser Test Badge threshold 100 XP.
- **Steps:** I selected BB-10 and inspected the profile XP and achievement card.
- **Expected result:** Profile XP 100; achievement says Unlocked.
- **Actual result:** The profile showed 100 XP and the Browser Test Badge showed 100 XP Required and Unlocked.
- **Status:** Pass.
- **Execution date:** November 28, 2026 Pacific; screenshot supplied during this session.
- **Environment:** Windows 11 Version 26H2 (Build 26300.10075); Chrome 158.0.8127.38 as last recorded in this session; exact versions were not separately recaptured for each fixture run.
- **Source baseline:** 6582a3bc0e90a158b6428b7af431c150f9706012 plus the browser-tests overlay preserved in ../browser-harness/.
- **Service mode:** Browser UI with simulated read-only service; no live Supabase calls or database writes.
- **URL:** http://127.0.0.1:5180/browser-tests/index.html?case=BB-10
- **Evidence:** [BB-10 screenshot](../evidence/browser/BB10-xp100.png).

### BB-11 — Above achievement threshold

- **Technique:** Boundary value analysis.
- **Test data:** Profile XP 101; Browser Test Badge threshold 100 XP.
- **Steps:** I selected BB-11 and inspected the profile XP and achievement card.
- **Expected result:** Profile XP 101; achievement says Unlocked.
- **Actual result:** The profile showed 101 XP and the Browser Test Badge showed 100 XP Required and Unlocked.
- **Status:** Pass.
- **Execution date:** November 28, 2026 Pacific; screenshot supplied during this session.
- **Environment:** Windows 11 Version 26H2 (Build 26300.10075); Chrome 158.0.8127.38 as last recorded in this session; exact versions were not separately recaptured for each fixture run.
- **Source baseline:** 6582a3bc0e90a158b6428b7af431c150f9706012 plus the browser-tests overlay preserved in ../browser-harness/.
- **Service mode:** Browser UI with simulated read-only service; no live Supabase calls or database writes.
- **URL:** http://127.0.0.1:5180/browser-tests/index.html?case=BB-11
- **Evidence:** [BB-11 screenshot](../evidence/browser/BB11-xp101.png).

### BB-12 — Below savings target

- **Technique:** Boundary value analysis.
- **Test data:** Goal current_amount 99; target_amount 100.
- **Steps:** I load the data and inspect the goal amounts/progress.
- **Expected result:** Saved $99.00 of $100.00; 99% complete.
- **Actual result (December 8 follow-up):** Saved $99.00 of $100.00; 99% complete.
- **Status:** Pass.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

### BB-13 — At savings target

- **Technique:** Boundary value analysis.
- **Test data:** Goal current_amount 100; target_amount 100.
- **Steps:** I load the data and inspect the goal amounts/progress.
- **Expected result:** Saved $100.00 of $100.00; 100% complete.
- **Actual result (December 8 follow-up):** Saved $100.00 of $100.00; 100% complete.
- **Status:** Pass.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

### BB-14 — Above savings target

- **Technique:** Boundary value analysis.
- **Test data:** Goal current_amount 101; target_amount 100.
- **Steps:** I load the data and inspect the goal amounts/progress.
- **Expected result:** Saved $101.00 of $100.00; progress capped at 100% under the proposed cap rule.
- **Actual result (December 8 follow-up):** Saved $101.00 of $100.00; 100% complete.
- **Status:** Pass.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

### BB-15 — Completed quest

- **Technique:** Equivalence partitioning; state transition.
- **Test data:** Profile p1; quest q1; matching user_quests row completed=true.
- **Steps:** I load the data, inspect both quest lists, and reload.
- **Expected result:** Quest appears only in Completed Quests; no new reward is given by reloading.
- **Actual result (December 8 follow-up):** Only completed card; no Complete Quest button; XP 90 before and after reload. Fixture resets on reload; this is not a persistence test.
- **Status:** Pass.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

### BB-16 — Incomplete quest record

- **Technique:** Equivalence partitioning; state transition.
- **Test data:** Profile p1; quest q1; matching user_quests row completed=false.
- **Steps:** I load the data and inspect Available Quests and Completed Quests.
- **Expected result:** An incomplete completed=false record leaves q1 available rather than completed. Kyle previously observed a nullable column with default false, supporting this test state. The follow-up confirms the display using synthetic data; live completion/reuse remains pending.
- **Actual result (December 8 follow-up):** Available count 1; Plan a budget has Complete Quest button; no completed card. No click or save attempted.
- **Status:** Pass.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

### BB-17 — Quest completion fails without retaining a reward

- **Technique:** State transition; error handling.
- **Test data:** Profile XP 90, level 1; quest reward 10. On the original client, force the second write to fail. On Kyle’s corrected branch, use an approved test-only failure inside the completion transaction after its XP update. A generic rejected network request alone does not prove database rollback.
- **Steps:** I will trigger the controlled completion failure, compare profile XP and completion records through approved test access, inspect user feedback, and reload. The steps were executed by Codex on December 9 in the local integration environment.
- **Expected result:** XP stays at 90, no completion is recorded, and the UI does not claim success. The original defect evidence is retained separately; Kyle’s local SQL rollback test is not this browser case.
- **Actual result (December 9):** The deliberate post-XP-update failure showed a visible error, preserved 90 XP and left no completion in PostgreSQL; reload preserved that state.
- **Status:** Pass in the local Supabase environment; hosted verification remains pending.
- **Execution environment/commit/evidence:** Codex at Kyle's request; unchanged corrected App, real local API/PostgreSQL and synthetic records. [Full evidence and reproduction](../../kyle/LOCAL_INTEGRATION.md).

### BB-18 — Transaction fetch fails

- **Technique:** Equivalence partitioning; error handling.
- **Test data:** Return a controlled error for transactions retrieval; other reads succeed.
- **Steps:** I load the dashboard and inspect the financial section and error feedback.
- **Expected result:** Failed retrieval is distinguishable from a true $0 balance; proposed error-feedback requirement needs Kyle’s agreement.
- **Actual result (December 8 follow-up):** The app shows the same $0 totals and empty transaction UI as BB-05. Error appears only in the developer console; no visible app error.
- **Status:** Fail against the proposed ST-03 visible-error requirement.
- **Execution attribution:** Codex at Kyle's request, December 8; real corrected App with simulated read-only service. This is not a new personal execution by Bashir. [Setup, screenshot and limits](../../kyle/BROWSER_FOLLOWUP.md).

## 4. My results and links to findings

| Evidence | What was observed | Related case/report |
| --- | --- | --- |
| SV-01, simulated source logic | completed=false row is classified as completed. | BB-16 / CQ-D002 |
| SV-02, simulated source logic | Profile stores 100 XP after failed completion insert; component state retains 90 XP. | BB-17 / CQ-D001 |
| SV-03, simulated source logic | Failed transaction read produces empty transaction state and zero calculations. | BB-18 / additional review concern, not a third confirmed defect report |
| SV-04, original simulated source logic | 1000 income and 250 expenses produce 750 net and 75% savings rate. | Historical arithmetic diagnostic; different data from executed BB-01. |

**Bashir's historical totals:** 18 specified; 6 personally observed passes; 12 then blocked. **Combined December 8 totals (historical):** 14 distinct cases executed, 13 passed, 1 failed, 4 blocked (BB-06/07/08/17). The eight additional executions are attributed to Codex at Kyle's request.

| Technique | Recorded browser execution |
| --- | --- |
| Equivalence partitioning | BB-01, BB-02, BB-03 passed: positive, zero, and negative net balance. |
| Boundary value analysis | BB-09, BB-10, BB-11 passed: XP 99, 100, and 101 around threshold 100. |
| December 8 follow-up | BB-04/05/12/13/14/15/16 passed; BB-18 failed the proposed visible-error requirement; executed by Codex at Kyle's request. |

Every newly passed case has its own active-case screenshot. The optional BB-01 replay is not counted as a seventh case. My original ordinary-page data-service identification remains incomplete; the fixture mode is known to be simulated. Kyle’s automated results are separate.

## My separate automated rerun

I ran Kyle’s checks on Windows PowerShell 5.1 with Node v25.2.1 and npm v11.6.2 at commit 6582a3bc0e90a158b6428b7af431c150f9706012. ESLint passed, 37 component cases passed, 18 local SQL cases passed, and the build passed. Node produced unsupported-engine warnings and npm reported 11 vulnerabilities. These facts belong to my review/defect evidence; they do not add to my black-box execution totals.

## 5. My confirmation and regression plan

Kyle has proposed corrections in PR #10, and my local automated rerun passed. Browser confirmation and live integration verification remain pending. I will repeat the linked failing scenario in an approved test environment. For CQ-D001, I will also confirm successful completion still awards exactly one reward and that a failed profile update produces no completion record. For CQ-D002, I will compare completed=true, completed=false, and no matching record, then check that quests belonging to a different profile do not alter the current profile's state. I will keep original and corrected evidence and will close a defect only after confirmation succeeds.

## 6. My remaining work

The reports, screenshots and harness are already committed to PR #9. The December 8 review checked the case counts, links, source identity and screenshot hashes and independently replayed the six fixture cases; see [review verification](../../reviews/2026-12-08-pr9-review.md).

1. Review/replay the four new local integration passes (BB-06/07/08/17); retain hosted verification as a limitation.
2. Keep CQ-D001/CQ-D002 browser/live confirmation separate from the six financial/achievement cases. Corrected quest persistence depends on the database migration and appropriate integration verification.
3. Include blocked cases, ST-03/ST-04 and integration limitations in the final quality assessment.
4. Prepare the shared presentation and demonstration with Kyle.

Six executed cases across two techniques are documented for the UI-with-simulated-service scope. This does not establish live-backend correctness or completion of the entire project.

## 7. My evidence and AI transparency

AI helped organize this report, reconcile its counts, and compare the values in my screenshots with the expected calculations. My six browser results come from my supplied case-specific screenshots. AI-assisted setup supplied the synthetic data, but the real App component produced the visible values. Original source diagnostics and Kyle’s automated checks remain attributed separately. I will review the final document before submitting and keep its limited service scope explicit. Test planning, defects, AI records, contributions, and presentation requirements still need their own final review.
