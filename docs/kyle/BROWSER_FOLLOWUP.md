# Browser follow-up and remaining-case disposition

Date: December 8, 2026. Coordinator: Kyle Kitching. Harness preparation, browser execution, evidence checks and report drafting: Codex at Kyle's request. Bashir designed the original cases and personally supplied the original six-case evidence. These eight additional executions are not attributed to Bashir or described as Kyle personally operating the browser. Partner review is pending for this follow-up.

## Setup and procedure

Application baseline: main 2cc3ad6262a41d4cfd6e621dd381dfe582d28df3, whose App.jsx still matches corrected snapshot 6582a3b (SHA-256 recorded in [results.json](evidence/browser-followup-2026-12-08/results.json)). Node 24.22.3; Vite 8.0.16; ChatGPT in-app browser on this Windows workspace. Exact browser engine/OS build was not separately measured for these runs; Bashir's recorded Chrome version is not reused as this run's environment.

The extended [harness](../bashir/browser-harness/README.md) supplies synthetic read responses and always rejects RPC writes. For each case, select its ID at http://127.0.0.1:5180/browser-tests/index.html, let the page reload, and compare the real app's visible output with the pre-existing expected result. Expected answers in the harness are collapsed during observation; results below use only the application's main content. BB-15 was also reloaded; BB-18 was compared directly with BB-05. No new product behavior was implemented to obtain a pass.

## Executed cases

| Case / technique | Input | Expected | Actual | Result / evidence |
| --- | --- | --- | --- | --- |
| BB-04: Equivalence partitioning | No income; expense 50 | Income 0, expense 50, net -50, savings rate 0%; no NaN/Infinity | Income $0.00, expenses $50.00, net $-50.00, savings rate 0%. | **Pass** — [screenshot](evidence/browser-followup-2026-12-08/BB-04.jpg), [app text](evidence/browser-followup-2026-12-08/BB-04.txt) |
| BB-05: Equivalence partitioning | Successful empty transaction list | All financial totals 0; savings rate 0%; both counts 0 | All totals $0.00, rate 0%, income/expense counts both 0. | **Pass** — [screenshot](evidence/browser-followup-2026-12-08/BB-05.jpg), [app text](evidence/browser-followup-2026-12-08/BB-05.txt) |
| BB-12: Boundary value analysis | Savings 99, target 100 | Saved 99 of 100; 99% | Saved $99.00 of $100.00; 99% complete. | **Pass** — [screenshot](evidence/browser-followup-2026-12-08/BB-12.jpg), [app text](evidence/browser-followup-2026-12-08/BB-12.txt) |
| BB-13: Boundary value analysis | Savings 100, target 100 | Saved 100 of 100; 100% | Saved $100.00 of $100.00; 100% complete. | **Pass** — [screenshot](evidence/browser-followup-2026-12-08/BB-13.jpg), [app text](evidence/browser-followup-2026-12-08/BB-13.txt) |
| BB-14: Boundary value analysis | Savings 101, target 100 | Saved 101 of 100; progress capped at 100% | Saved $101.00 of $100.00; 100% complete. | **Pass** — [screenshot](evidence/browser-followup-2026-12-08/BB-14.jpg), [app text](evidence/browser-followup-2026-12-08/BB-14.txt) |
| BB-15: Equivalence partitioning / state transition | Profile XP 90; matching true completion | Completed card only; no completion button; reload does not change XP | Only completed card; no Complete Quest button; XP 90 before and after reload. Fixture resets on reload; this is not a persistence test. | **Pass** — [screenshot](evidence/browser-followup-2026-12-08/BB-15.jpg), [app text](evidence/browser-followup-2026-12-08/BB-15.txt) |
| BB-16: Equivalence partitioning | Profile XP 90; matching false completion | Available card and completion button; no completed card | Available count 1; Plan a budget has Complete Quest button; no completed card. No click or save attempted. | **Pass** — [screenshot](evidence/browser-followup-2026-12-08/BB-16.jpg), [app text](evidence/browser-followup-2026-12-08/BB-16.txt) |
| BB-18: Equivalence partitioning / error handling | Only transactions returns data:null and a controlled error | Proposed ST-03 requirement: visible unavailable/error state distinct from a successful empty response | The app shows the same $0 totals and empty transaction UI as BB-05. Error appears only in the developer console; no visible app error. | **Fail** — [screenshot](evidence/browser-followup-2026-12-08/BB-18.jpg), [app text](evidence/browser-followup-2026-12-08/BB-18.txt) |

BB-15's [reload screenshot](evidence/browser-followup-2026-12-08/BB-15-reload.jpg) confirms display and XP are stable when the same fixture reloads; it does not prove a server save. BB-16 confirms the fixed classification in a browser with synthetic data, but completing/reusing that row against live Supabase remains unverified.

BB-18 **fails the proposed error-feedback requirement**. The [console record](evidence/browser-followup-2026-12-08/BB-18-console.json) confirms the injected read error was received. App-only text exactly matches BB-05's successful empty result. The amber fixture panel and console are not product error feedback. This strengthens ST-03's evidence; ST-03 stays open and no correction is claimed. ST-04 also stays open and was not exercised by these positive-target savings cases.

## Combined counts and remaining cases

Bashir's six original cases remain six passes. The additional eight give seven passes and one failure. Across the 18 planned cases: **14 executed, 13 passed, 1 failed, 4 blocked**. Replaying the original six is a regression check, not six additional distinct cases.

| Remaining case | Why it is still blocked | Evidence already available / next action |
| --- | --- | --- |
| BB-06 | Quest write and reload/persistence at XP 99 require a working integration environment. | Component WB-07 and SQL-05 cover local boundaries; restore access, run preflight, use controlled data, then verify through the app. |
| BB-07 | Quest write and persisted XP 100/level 2/one completion unverified in live integration. | Same local evidence; verify the RPC and saved row through the actual app role. |
| BB-08 | Quest write and persisted XP 101 with one reward unverified in live integration. | Same local evidence plus SQL-03 for local retry behavior; verify live result and reload. |
| BB-17 | Need a controlled transaction failure after the XP write, followed by storage inspection and UI/reload confirmation. | SQL-D01 proves local rollback in PGlite. Do not equate a generic RPC rejection with rollback or inject a failure trigger into shared live data casually. |

Kyle opened the project for inspection. The dashboard reported Unhealthy and Table Editor timed out; see [live access observation](evidence/browser-followup-2026-12-08/LIVE_ACCESS.txt). No SQL was run, and current function installation remains unknown. The [existing preflight](../../supabase/preflight.sql) remains the first database step when access works.

## Verification and attribution

[Adapter/lint checks](evidence/browser-followup-2026-12-08/CHECKS.txt), [raw browser observations](evidence/browser-followup-2026-12-08/browser-observations.json), [original-six replay](evidence/browser-followup-2026-12-08/original-six-replay.json), and [results/hashes](evidence/browser-followup-2026-12-08/results.json) are preserved. The original screenshot files and before-fix evidence were not edited. The unchanged production/test source retains its already verified 37 component and 18 SQL passes.

Actual continuation prompt: "Continue and make sure what we are doing is aligning to the project requirements". Context: supplied assignment, merged PRs #9/#10, twelve blocked case definitions, existing read-only harness and the accepted ST-03/ST-04 dispositions. Codex extended fixtures, executed checks and drafted these results. The prior four focused AI activities remain the project's focused-use record; this broad continuation is not relabeled as another independently focused prompt. No new personal acceptance by either student is inferred. Review this follow-up through its PR before final submission.
