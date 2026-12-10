My AI Transparency and Review Checklist

**Latest team update (December 9):** Four real local Supabase browser cases now pass, giving **17 passed, 1 failed, 0 blocked** across the recorded environments. Codex executed these at Kyle's request; they are not Bashir's personal reruns. Hosted verification remains pending. [Evidence and limits](../../kyle/LOCAL_INTEGRATION.md).
Author: Bashir Abdulkadir

**December 8 follow-up:** The first-person six-case record below preserves Bashir's own November executions. Codex later ran eight additional cases at Kyle's request: seven pass, one fail. The team total at that point was **13 passed, 1 failed, 4 blocked**. See [follow-up evidence](../../kyle/BROWSER_FOLLOWUP.md), [requirements checklist](../../REQUIREMENTS_CHECKLIST.md) and [draft assessment](../../FINAL_QUALITY_ASSESSMENT.md). The newer runs are not attributed to Bashir.

Project: CoinQuest — AD361 final project

Original activity record: November 28, 2026. Link/status reconciliation: December 8, 2026.
What AI helped me do
AI helped draft and organize my test plan, black-box cases, defect reports, and progress updates. It also inspected the original source, executed limited simulated source diagnostics, and prepared the read-only browser fixture setup.

I personally ran the local automated commands, supplied their terminal output, selected browser scenarios, and supplied screenshots of the actual rendered application. Six distinct browser cases are recorded as passed: BB-01, BB-02, BB-03, BB-09, BB-10, and BB-11. Twelve planned cases remain blocked.

The five new browser cases and optional BB-01 replay used a clearly labeled simulated read-only service around Kyle's unchanged corrected App.jsx at 6582a3b. I count BB-01 once. This is browser execution with controlled responses, not live Supabase integration or verification of deployed quest corrections.

I distinguish my own command/browser execution from AI-generated code, AI-executed diagnostics, and Kyle's work. AI assistance was substantial; I do not describe it as only spelling or formatting help.
My actual AI-use history
The entries below preserve actual requests and their context. Some requests were broad or depended on earlier conversation context. I do not relabel them as three new focused prompts, invent past conversations, or count unused templates as completed AI uses.
1. Draft my assigned testing sections
Complete follow-up prompt:
ok now create all my parts and use human use i my parts.

Context provided: CoinQuest-main.zip, the assignment requirements, my assigned sections (test planning, black-box testing, and defect management), and the earlier test-plan draft.

Activity supported: Organizing the plan, designing cases, and investigating possible defects from the source.

Response and use: AI produced first-person draft documents, eighteen black-box cases, and two source-supported defect reports. It also executed diagnostic checks with simulated hooks and database responses after package downloads failed in its workspace.

My review and disposition: I used these documents as drafts, then updated them as my work progressed. I retained the original diagnostic evidence, kept unexecuted cases clearly identified, and later replaced outdated zero-execution statements with the results I actually observed.

Verification and limits: The original diagnostic observations are preserved in ../evidence/source_verification.json. They are not my manual browser testing or live database evidence. A broad follow-up prompt alone does not demonstrate three focused uses.
2. Reconcile my black-box report with actual observations
Complete prompt:
can you fix all so i can pass?

Context provided: My uploaded black-box report, Pasted text(20261128-010615).txt, with eighteen cases and conflicting progress statements; the earlier dashboard/transaction screenshots were also in the conversation.

Activity supported: Checking test-result consistency and evidence-based reporting.

Response and use: AI corrected the partition example and totals, retained BB-01's observed result, updated obsolete dependency blockers, and kept the other cases unexecuted until evidence existed. Later updates used my separately supplied fixture screenshots to record the five additional runs.

My review and disposition: I kept BB-01 counted once, preserved blocked cases, and used case-specific screenshots for the five new passes. I did not replace missing observations with Kyle's component-test results. I copied the revised report and evidence into my branch and pushed the updates.

Verification: The screenshots show the real App's visible financial values and achievement states. The full six-case evidence package was pushed in commit 4e41de6. Expected/actual results and links are in BLACK_BOX_TESTING.md and BROWSER_EXECUTION_UPDATE.md.

Limits: The original BB-01 service type remains unconfirmed. Fixture results do not verify live Supabase, database permissions, concurrency, or persistence. This prompt depended on substantial supplied context; I do not claim its wording alone was a well-specified focused prompt.
3. Package my original screenshot evidence
Complete prompt:
Create a complete folder with files, in everything. Use the screenshots that I shared earlier, like BB01-dashboard.png
BB01-transactions.png:

Context provided: My two original CoinQuest screenshots, the BB-01 record, source-commit output, browser/OS version screenshot, and the required repository evidence path.

Activity supported: Preserving and linking test evidence.

Response and use: AI copied my original images into a downloadable folder with stable names, updated the report's links, and supplied copy/commit instructions. Later packaging retained the additional case screenshots and browser harness.

My review and disposition: I copied the images into my repository, checked the file listing, and committed/pushed the evidence. I kept the original images rather than generated replacements. I retained the distinction between the original ordinary-page observation and the later fixture replay.

Verification: BB-01 evidence was pushed in 8a5d25d; the six-case package followed in 4e41de6. Image integrity information is in ../evidence/browser/README.md.

Limits: Packaging images is supporting evidence work, not another executed test or a substitute for the assignment's focused testing prompts.
Browser-fixture assistance
After discussing the missing browser-data setup, I supplied CoinQuest-kyle-review.zip identifying commit 6582a3bc0e90a158b6428b7af431c150f9706012. AI used it to prepare a separate fixture entry, scenario datasets, a read-only service adapter, and verification code. There was no additional standalone typed prompt accompanying that archive upload, so I do not invent one.

The assistant's initial checks verified fixture/source compatibility, not browser rendering. I then installed the files, ran the fixture verifier and Vite server, selected cases, and supplied actual browser screenshots. Those later observations support the five new browser results.

The fixture adapter supplies data; the corrected App.jsx at 6582a3b computes and renders the financial values and achievement status. The baseline component is hash-checked by the fixture configuration. No live credentials or database writes are required in this mode.

Reproduction instructions are in ../browser-harness/README.md.
My independent local command rerun
I personally ran ESLint, component coverage tests, local SQL tests, and the production build at commit 6582a3bc0e90a158b6428b7af431c150f9706012:
- ESLint passed.
- Thirty-seven component tests passed.
- Eighteen local SQL tests passed.
- The production build passed.
My Node v25.2.1 run produced unsupported-engine warnings, and npm reported eleven dependency vulnerabilities. I recorded these limitations rather than changing dependencies silently.

AI helped interpret the output, but the command execution shown in my supplied PowerShell output was mine. Kyle's original generated tests, proposed corrections, and their earlier assistant-executed runs remain attributed separately.
Team requirement: focused AI-assisted testing
The project requires at least three focused AI uses with complete prompts, activity, context, response use, and accepted/revised/rejected decisions. This requirement is for our partnered project; I do not claim that my broad requests alone satisfy it.

Kyle's log, now included in main, contains four actual activities in docs/kyle/AI_TESTING_LOG.md:
1. Static source review.
2. White-box design and automated demonstrations.
3. Evidence-based explanation of the XP failure.
4. Correction review before deployment.
That log preserves prompts, context, response use, verification, and Kyle's scoped decisions. REVIEW_DECISIONS.md records his acceptance of the two fixes and decision to leave ST-03/ST-04 open. Those are Kyle's decisions, not decisions I will attribute to myself.

The source log reviewed for the November record is at commit 6582a3bc0e90a158b6428b7af431c150f9706012. PR #10 has since been approved and merged; the team log and review decisions are available on main. The December 8 documentation review verified the following links without changing the recorded prompts.

[Team AI log on main](https://github.com/ching202/CoinQuest/blob/main/docs/kyle/AI_TESTING_LOG.md)

[Kyle's review decisions on main](https://github.com/ching202/CoinQuest/blob/main/docs/kyle/REVIEW_DECISIONS.md)

These team records are included in main and linked above. Proposed prompt templates from my earlier draft were not executed as written, so they are not presented here as completed interactions.
My review checklist
- [x] I ran the local automated commands and supplied their terminal output.
- [x] I supplied actual screenshots for six distinct browser cases.
- [x] I kept simulated-service results separate from live integration.
- [x] I preserved original evidence and contributed commits through PR #9.
- [x] I updated my reports instead of marking all planned cases passed.
- [ ] I can explain my partitions, boundary values, and fixture limitations without relying on AI wording.
- [ ] Kyle and I have completed the final review of requirements and remaining risks.
- [x] Team AI log and review-decision links are accessible on main (verified by Codex during Kyle's December 8 documentation review; not attributed as a new personal check by Bashir).
- [ ] I have finished my presentation and demonstration portion with Kyle.
Checked items are supported by the supplied command history, screenshots, or commits. Unchecked items remain pending rather than being assumed complete.
