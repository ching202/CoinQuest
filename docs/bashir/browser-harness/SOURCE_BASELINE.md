# Source and limits

Baseline: Kyle's supplied archive, commit 6582a3bc0e90a158b6428b7af431c150f9706012.

Normalized LF App.jsx SHA-256: 29460de0075467c06ef6316af0cbbb2a798ff6edce293815785afac10c17942a

This package adds frontend/browser-tests only. It does not replace App.jsx, src/supabase.js, the normal Vite configuration, package.json, or database SQL. The custom config imports the unchanged corrected App component at 6582a3b and substitutes its Supabase import with the read-only fixture adapter. Case data are independent records; the fixture adapter does not implement the application's financial or achievement calculations.

The amber panel belongs to the test harness. The dashboard and achievement cards below it belong to the real App.jsx from corrected snapshot 6582a3b. No user pass/fail results are automatically populated.

The custom entry and ordinary HTML route both use fixtures when this custom config is running. A restrictive connection policy provides a second check against external service calls. The original six fixtures contain no available quests. BB-16 now includes an available quest for classification inspection, but RPC still always returns an error without writes. This mode cannot test Supabase, SQL migration deployment, database permissions, concurrency, or persistence.

Historical setup note: the assistant's initial npm ci attempt was blocked by HTTP 403, so its original diagnostics in VERIFICATION.txt did not establish browser execution. Bashir subsequently ran the fixture and supplied the case screenshots. Codex independently replayed the six scenarios on December 8; see [the review record](../../reviews/2026-12-08-pr9-review.md). These observations remain separate from the adapter verifier.

Copy the complete browser-tests folder into the checked-out Kyle frontend. The config checks the App.jsx hash with line endings normalized and refuses a changed/incorrect baseline. Run the normal app with npm run dev when real-service testing is wanted; that is a separate mode. This package should not be deployed.

The historical fixture-panel label "Original App.jsx" means the real component was not rewritten for the harness. Its hash identifies the corrected 6582a3b source, not the pre-fix App archived under docs/kyle/evidence/before-fixes. Original screenshots and the historical verifier log remain unchanged. The extended harness label now says "Real corrected App.jsx". Synthetic errors can be injected per table; successful reads still return copies.
