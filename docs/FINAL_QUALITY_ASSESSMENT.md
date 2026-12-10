# Final quality assessment — draft for partner review

Updated December 9, 2026 with Codex at Kyle's request. Both partners still need to review the assessment and complete their presentation/demo.

## Assessment

CoinQuest's tested calculations, savings and achievement boundaries, and quest classification match their expected results within the recorded test environments. Quest completion now also has real local Supabase/PostgreSQL evidence for XP boundaries, persistence after browser refresh, repeat requests and rollback after a completion write fails. This supports a functioning local demonstration with synthetic data; it does not establish hosted deployment or production readiness.

## Results and confidence

- Black-box: **18 executed, 17 passed, 1 failed, 0 blocked**, combining the original and follow-up environments. Bashir supplied six original passes. Codex added seven simulated-service passes/one failure, then four real local database passes at Kyle's request. Bashir's earlier 14-case replay remains historical and does not count as extra cases.
- Corrected component suite: 37 pass. PGlite SQL suite: 18 pass. New real local API integration suite: eight pass. Lint and build pass. [Latest evidence](kyle/LOCAL_INTEGRATION.md).
- App.jsx coverage from the unchanged-source audit: 97.97% statements, 98.64% branches. No new coverage percentage or SQL coverage claim is made for the integration checks.
- Original pre-fix full run: 28 pass and two fail, preserved as historical evidence.

## Findings and limits

CQ-D001 is corrected and confirmed locally. A single database transaction owns XP and completion. BB-17's controlled trigger rejects completion only after observing 100 XP inside the transaction; stored XP returns to 90, no completion remains, and the browser shows failure. BB-06/07/08 confirm successful saves after refresh. API repeats award XP only once.

CQ-D002 is corrected and confirmed locally. True-only classification keeps false/null records available; the real local API completes either record in place without duplicating its ID. The earlier BB-16 classification and component tests remain separately attributed. Hosted closure remains pending for both defects.

BB-18/ST-03 remains failed/open: a transaction read error produces the same zero totals/empty account as a successful empty response. ST-04's zero savings target concern remains open. No new fix is claimed for either.

The hosted dashboard briefly recovered and showed no public completion function or completion-pair index before SSL connection failures returned. No hosted migration or records were changed. The local schema/policies are controlled fixtures, not a verified copy of hosted authorization. General concurrency, real-user ownership, cross-browser behavior and production readiness remain unverified. The local setup uses the experimental managed CLI stack; Windows host proxy listeners were observed on 0.0.0.0 despite loopback endpoint URLs, so network isolation is not claimed. Use only synthetic data and see [setup limits](../local-demo/README.md).

The earlier [dependency assessment](DEPENDENCY_ASSESSMENT.md) records 12 development-tree findings (four moderate, seven high, one critical) and zero in the production-only npm audit. Those findings remain open. The newly added pinned CLI/container stack is not covered by that audit; zero production npm findings are not a security certification.

## Remaining work

Bashir reviews/replays the new integration setup and both partners review this assessment. Prepare slides and the approved combined recording, showing the running app, an executed test, a finding and its correction/confirmation. Both partners must speak and demonstrate. Distinguish the earlier simulated service from the real local API and identify all data as synthetic. Add final artifacts, meet the instructor's applicable Q&A/delivery conditions and submit by the applicable deadline.

See [requirements](REQUIREMENTS_CHECKLIST.md), [local integration](kyle/LOCAL_INTEGRATION.md), [historical follow-up](kyle/BROWSER_FOLLOWUP.md), [defects](bashir/docs/DEFECT_REPORTS.md), and [recording checklist](FINAL_RECORDING_CHECKLIST.md).
