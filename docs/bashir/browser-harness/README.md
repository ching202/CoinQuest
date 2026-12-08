# Reproduce the browser fixtures

Copy the contents of this browser-harness directory into frontend/browser-tests in the matching Kyle source checkout at 6582a3bc0e90a158b6428b7af431c150f9706012. Do not run it from this documentation directory. Use the dependencies already installed from that checkout's lockfile.

From frontend, run:

```powershell
node browser-tests/verify.mjs
npm exec -- vite --config browser-tests/vite.config.mjs
```

Open http://127.0.0.1:5180/browser-tests/index.html?case=BB-02 and select each case. A changed baseline App hash blocks startup. Read SOURCE_BASELINE.md for the adapter boundary and limitations. The original assistant-only startup limitation in that document is historical: Bashir subsequently started Vite 8.0.16 and supplied actual browser screenshots. The original verification log is preserved and is not recast as browser execution.

No live service access or database writes occur. Bashir's original six results come from his screenshots. The December 8 follow-up has separately attributed browser observations; neither set is inferred from the adapter verifier. Normal application startup/deployment is a separate mode.

PR #9 is merged; the same setup can be copied from docs/bashir/browser-harness into frontend/browser-tests in the combined checkout. The App hash must still match corrected snapshot 6582a3b. The harness does not exercise quest writes.

The harness now contains 14 selectable cases. The eight additional cases cover zero/empty transactions, positive savings boundaries, true/false quest classification and a controlled transaction read error. BB-18 intentionally exposes ST-03 and is a recorded failed browser case, not a failing adapter check. Quest buttons are for display inspection only; RPC always rejects. See [follow-up](../../kyle/BROWSER_FOLLOWUP.md).
