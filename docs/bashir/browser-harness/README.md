# Reproduce the browser fixtures

Copy the contents of this browser-harness directory into frontend/browser-tests in the matching Kyle source checkout at 6582a3bc0e90a158b6428b7af431c150f9706012. Do not run it from this documentation directory. Use the dependencies already installed from that checkout's lockfile.

From frontend, run:

```powershell
node browser-tests/verify.mjs
npm exec -- vite --config browser-tests/vite.config.mjs
```

Open http://127.0.0.1:5180/browser-tests/index.html?case=BB-02 and select each case. A changed baseline App hash blocks startup. Read SOURCE_BASELINE.md for the adapter boundary and limitations. The original assistant-only startup limitation in that document is historical: Bashir subsequently started Vite 8.0.16 and supplied actual browser screenshots. The original verification log is preserved and is not recast as browser execution.

No live service access or database writes occur. The six results in BLACK_BOX_TESTING.md come from Bashir's screenshots, not the adapter verifier. Normal application startup/deployment is a separate mode.

After PR #9 is integrated, the same setup can be copied from docs/bashir/browser-harness into frontend/browser-tests in the combined checkout. The App hash must still match corrected snapshot 6582a3b. The harness does not exercise quest writes.
