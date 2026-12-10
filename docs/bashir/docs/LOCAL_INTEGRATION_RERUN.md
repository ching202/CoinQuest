# My Local Supabase Integration Rerun

**Author:** Bashir Abdulkadir
**Date:** December 10, 2026
**Reviewed snapshot:** PR #14, commit e290977

## Environment

I used Windows PowerShell 5.1, Node v24.22.3, pnpm v12.28.0,
and Docker Engine 29.9.2.

I followed the local-demo setup instructions and opened the
application at http://127.0.0.1:5181.

These checks used real local Supabase and PostgreSQL with
disposable synthetic records. They did not use the hosted
Supabase project or the earlier read-only browser mocks.

## BB-07 — Successful quest completion

I prepared BB-07 using the local control script and completed
the quest in the browser.

The resulting page showed 100 XP, Level 2, and the completed
quest. After refreshing, the same state remained.

Independent database inspection confirmed:

- XP: 100.
- Level: 2.
- Exactly one completion record with completed=true.
- Failure trigger: false.

**Result: Pass — browser result, reload and stored data agree.**

## BB-17 — Failed completion rolls back XP

Before attempting completion, database inspection confirmed
90 XP, Level 1, no completion records, and an active failure trigger.

I clicked Complete Quest. The application displayed:
“Could not confirm quest completion. Please try again.”

The profile remained at 90 XP, and the quest stayed available.
After refreshing, the same state remained.

Independent database inspection after the failed attempt confirmed:

- XP: 90.
- Level: 1.
- Completion records: none.
- Failure trigger: true.

The test-only trigger deliberately rejects completion after
the transaction reaches the XP update. The resulting stored
state supports rollback rather than a retained partial reward.

**Result: Pass — visible failure, reload and stored rollback agree.**

## Cleanup and normal completion check

I removed the deliberate failure setup by preparing DEMO.
I then completed its 10-XP quest successfully.

The browser showed the success alert and then 100 XP,
Level 2, and a completed quest.

Database inspection confirmed 100 XP, Level 2, one true
completion record, and failureTrigger=false.

This DEMO check is separate from BB-07 and BB-17 and does
not increase the number of distinct planned cases.

## Counts, attribution and limits

Kyle’s PR #14 records the four formerly blocked cases as
passing in local integration. The combined project record is
17 passed, 1 failed, and 0 blocked across 18 planned cases.

I personally reran BB-07 and BB-17. My reruns do not add new
distinct cases, and I do not claim personal execution of
BB-06 or BB-08.

BB-18 remains failed, supporting ST-03. ST-04 remains open.
The combined results span simulated browser fixtures and
local integration environments.

My checks support successful local completion and local
rollback confirmation for CQ-D001. Hosted deployment,
production permissions and general concurrency remain
outside this verification.

I followed the supplied synthetic-data setup. I did not
change firewall settings or claim that the documented
Windows listener limitation had been resolved.

AI helped interpret the terminal output and screenshots
I supplied and draft this record. I personally operated
the commands and browser for these reruns.