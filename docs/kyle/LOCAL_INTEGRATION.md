# Local Supabase integration — December 9, 2026

Executor: Codex at Kyle's explicit request to set up the recommended local Supabase environment. Kyle and Bashir still need to review and explain these results; this is not a claim that either personally operated these browser runs.

The four formerly blocked designed browser cases now pass in the local integration environment. Combined distinct black-box totals are **18 executed: 17 passed, 1 failed, 0 blocked**. Earlier executions retain their original environments and attribution. This is a mixed-environment total, not 18 hosted Supabase passes. BB-18/ST-03 remains the one failed case; ST-04 remains open.

## Environment and source

- Windows, Node 24.22.3, Docker Engine 29.9.3, Supabase CLI 3.5.0 managed Docker stack; exact service images/digests in [supabase.lock](../../local-demo/supabase/supabase.lock).
- Real App.jsx, Supabase JS client, local HTTP API/PostgREST, and PostgreSQL 17.12. No service mock intercepts these calls. The in-app browser operated http://127.0.0.1:5181/.
- Source baseline ec3bf1a9aa38bfb38a4ed7e570078c66056a956c; App.jsx and correction SQL are unchanged from the accepted fix. App SHA256: `29460de0075467c06ef6316af0cbbb2a798ff6edce293815785afac10c17942a`.
- Correction SQL SHA256: `e08ace160c29a110cb20f3040b63e90288b9c3bc9e677350b7bba6da6b8ddfde`. The local starter copies these exact bytes into a separate migration chain.
- Disposable synthetic profile `00000000-0000-4000-8000-000000000001` and quest `10000000-0000-4000-8000-000000000001`. The local banner and student@example.test identify the data as synthetic.
- Local fixture schema and access policies are explicit test assumptions, not a full reproduction of hosted DDL, permissions, authentication, or real-user ownership. See [setup and commands](../../local-demo/README.md), including the experimental runtime and Windows host-listener limitation.

## Browser executions

For each case, prepare the named fixture with `node local-demo/control.mjs case CASE`, reload the App, inspect the initial state, click Complete Quest once, inspect success/error, reload, and independently read PostgreSQL with `node local-demo/control.mjs inspect`. Success alerts were acknowledged through the browser. No original result was overwritten.

| Case / technique | Input | Expected | Observed browser and stored data | Result / evidence |
| --- | --- | --- | --- | --- |
| BB-06 / BVA | 98 XP, level 1, reward 1 | 99 XP, level 1, persistent completion | 99 XP and level 1 after reload; one true completion in PostgreSQL | Pass: [screen](evidence/local-integration-2026-12-09/BB-06-reload.jpg), [UI](evidence/local-integration-2026-12-09/BB-06-reload.txt), [database](evidence/local-integration-2026-12-09/BB-06-database.json) |
| BB-07 / BVA | 99 XP, level 1, reward 1 | 100 XP, level 2, one completion | 100 XP and level 2 after reload; completed card and unlocked badge; one true completion | Pass: [screen](evidence/local-integration-2026-12-09/BB-07-reload.jpg), [UI](evidence/local-integration-2026-12-09/BB-07-reload.txt), [database](evidence/local-integration-2026-12-09/BB-07-database.json) |
| BB-08 / BVA | 100 XP, level 2, reward 1 | 101 XP, level 2, one reward | 101 XP and level 2 after reload; one true completion | Pass: [screen](evidence/local-integration-2026-12-09/BB-08-reload.jpg), [UI](evidence/local-integration-2026-12-09/BB-08-reload.txt), [database](evidence/local-integration-2026-12-09/BB-08-database.json) |
| BB-17 / state transition, error handling | 90 XP, reward 10; controlled failure after XP update | Roll back XP, no completion, visible failure, no success | Error message appeared; XP stayed 90, quest remained available and no completion was stored; reload retained that state | Pass: [error screen](evidence/local-integration-2026-12-09/BB-17-error.jpg), [error UI](evidence/local-integration-2026-12-09/BB-17-error.txt), [reload](evidence/local-integration-2026-12-09/BB-17-reload.jpg), [database](evidence/local-integration-2026-12-09/BB-17-database.json) |

The BB-17 trigger checks that XP has reached 100 inside the transaction before raising its deliberate exception. Its failure rolls back the whole RPC. Independent database inspection then finds 90 XP and zero completions. The browser console records a completion error but serializes its payload as Object; the separately recorded API test captures the explicit trigger message. The fixture was restored to DEMO after the run, removing the failure trigger.

## Automated checks and limits

Eight new [real local API tests](../../local-demo/api.test.mjs) pass: six initial reads, three XP-boundary/retry checks, false/null row reuse, rollback, and restricted fixture writes. [Actual output](evidence/local-integration-2026-12-09/api-results.txt). The false/null tests preserve the completion row ID and award XP once. These are API confirmations, not additional browser case counts.

The existing 37 component tests and 18 PGlite SQL tests passed again. Lint and build passed. Their evidence and the setup/script hashes are listed in [verification.json](evidence/local-integration-2026-12-09/verification.json). Previous coverage percentages remain historical measurements of the unchanged App; no new coverage run is claimed here.

CQ-D001 is corrected and confirmed through local API and browser rollback/persistence. CQ-D002 is corrected and confirmed through component classification, prior BB-16, and real local API false/null row reuse. Hosted deployment/closure remains unverified. These checks do not establish general concurrency, cross-browser behavior, authorization for real users, or production readiness.

The hosted dashboard briefly recovered: the public function list was empty and its index list lacked the completion-pair index. Policies then failed to load with an SSL error. No hosted migration, SQL execution, or record change occurred. The local environment is independent and is the appropriate source of the new integration claims.

## Review and demonstration

Bashir should run the local starter, inspect the four new records, replay at least a success and BB-17, and review the final assessment and defect dispositions. Kyle should explain why 100 XP inside the failed transaction becomes 90 after rollback. Both partners should use the new 17/1/0 totals while labeling the mixed environments. The presentation, actual recordings, instructor conditions and final submission remain to complete.

Additional durability check: a successful 100-XP completion survived a full managed Supabase stop/start with the same completion row ID and true flag. [Before](evidence/local-integration-2026-12-09/restart-before.json) and [after](evidence/local-integration-2026-12-09/restart-after.json) database records match. This operational check is not an additional designed black-box case. The fixture was then restored to DEMO.
