# Final presentation, recording and submission checklist

Prepared December 9, 2026; final-artifact update December 11. The planning guidance below is retained as historical context. The [final presentation index](presentation/README.md) now links the approved combined recording, slides and chapters.

Both partners supplied recorded speaking sections and selected the existing combined video as their final version. Bashir presents planning, black-box results and defect evidence. Kyle narrates static/white-box testing, AI decisions and the recorded local rollback demonstration. Codex operated the recorded demonstration and assembled the supplied recordings; this is not attributed to independent student command execution. Publishing these artifacts does not itself prove every presentation criterion was met or constitute Canvas submission.

Kyle confirmed on December 11 that no replacement Q&A questions had been assigned. Add the questions and answers if the instructor supplies them later.

## Approved format and deadline

Kyle confirmed that the instructor approved a combined video made from separately recorded sections. Confirmation supplied in this chat: "Yes—this recording format is approved". Retain the actual approval and follow any conditions it contains. The supplied assignment requires both partners to speak and participate in the demonstration; separate sections must still show both contributions.

The assignment supplied to this workspace lists **December 16, 2026 at 11:59pm**. A scheduled class presentation or an instructor-approved recording/outline deadline may be earlier. Use the actual course schedule and approval for that delivery date. Where the attendance-exception instructions apply, send the required outline/slides/video and include the instructor's replacement Q&A answers with the final materials. No attendance or Q&A exemption is inferred from approval of the recording format.

## Content to include

| Required content | Suggested lead | Concrete material |
| --- | --- | --- |
| Existing app and test plan | Bashir | Explain CoinQuest, scope, environment, objectives, risks and entry/exit criteria. |
| Black-box techniques and results | Bashir | Explain EP using positive/zero/negative net balance; explain BVA using 99/100/101 around threshold 100. Show one running fixture case and compare its expected/actual result. |
| Static and white-box testing | Kyle | Explain the guided App.jsx inspection, clean lint versus logic defects, statement/branch/collection testing and coverage limits. |
| Defect and correction/confirmation | Both | Bashir introduces the defect record and original result. Kyle shows the relevant correction and executes its confirmation test. |
| AI use and human review | Both | Explain actual prompts, assistance, verification and decisions. Do not claim AI-generated wording or commands were independently authored/executed. |
| Results and final quality assessment | Both | State 17 browser passes, 1 failure, 0 blocked across disclosed environments; 37 component, 18 PGlite SQL and eight local API passes. Explain hosted integration limits, ST-03/ST-04 and dependency findings. |

## Demonstration that does not depend on Supabase

1. Bashir launches the [fixture setup](bashir/browser-harness/README.md), explicitly says the service responses are simulated/read-only, and shows the real App with a named case. For example, compare BB-09 at 99 XP with BB-10 at 100 XP and the achievement threshold. A browser case is not a live database save.
2. Bashir shows CQ-D001's recorded original failure (stored XP 100, screen 90 after the completion-record write failed) and its status in the [defect report](bashir/docs/DEFECT_REPORTS.md). Label historical output as historical.
3. Kyle explains the corrected one-RPC transaction and runs a confirmation test live during his recording. From frontend, with dependencies installed, run: node --test --test-name-pattern=SQL-D01 database/complete-quest.test.js. Show the selected test pass and any other tests reported as filtered/skipped. This executes the real migration in local PGlite; it is not Supabase integration.
4. Kyle explains why that test establishes local rollback: it forces failure after XP was updated and checks that stored XP returns to 90 and no completion remains. Point to the test assertions; do not present a generic rejected mock RPC as proof of database rollback.
5. Together, through the combined recording, explain the final assessment and unresolved limits. Both partners must have visible speaking/demo participation, not just a name on a title slide.

## Original completion gates (historical planning checklist)

- [ ] Both partners review the final assessment and can explain their sections in their own words.
- [ ] Slides cover every topic above and identify both partners and the public repository.
- [ ] Both recorded segments show the necessary app/test/evidence clearly, with audible narration and consistent figures.
- [ ] The combined video is watched end to end; both speaking and demonstration contributions are present.
- [ ] Slides and video (or an instructor-accepted accessible video link) are included in the repository; visibility/access is checked without relying on a private login.
- [ ] Any required replacement Q&A and instructor conditions are included.
- [ ] README links all final artifacts; final course submission is completed before the applicable deadline.

These original checkboxes are not a current publication status report. See the final-artifact update above and [project status](PROJECT_STATUS.md) for the delivered files. Student Canvas submission and any later instructor questions remain outside artifact preparation.

## Real local database demonstration option

The [local Supabase setup](../local-demo/README.md) now supports a real quest save and refresh. Bashir can prepare BB-07, show 99 XP, complete the quest and show 100 XP/level 2 after refresh. Kyle can prepare BB-17, show the visible failure and independently inspect rollback to 90 XP/no completion, then execute `node --test local-demo/api.test.mjs` from the root. Restore DEMO afterward. Label synthetic data and local database scope. The earlier simulated fixture/PGlite demonstration remains valid within its stated limits.
