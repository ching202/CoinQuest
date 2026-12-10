# CoinQuest local Supabase demonstration

This runs the existing React App against real local Supabase/PostgREST and PostgreSQL. The records are disposable synthetic data. It does not connect to the hosted project or reproduce its unknown grants/policies.

Prerequisites: Node matching `frontend/package.json`, pnpm, Docker Desktop running, and frontend dependencies installed with the existing lockfile. Supabase CLI is pinned to 3.5.0 and uses its experimental managed Docker stack. The first startup downloads containers and needs internet access. Later runs can use the downloaded images. The checked-in Supabase service lockfile pins container digests.

From the repository root:

```powershell
node local-demo/start.mjs
node frontend/node_modules/vite/bin/vite.js --config frontend/vite.local.config.mjs
```

The local configuration has distinct ports: API 54421, database 54422, Studio 54423, App 5181. The managed stack is tied to this checkout and branch. The starter checks the reported endpoint addresses and verifies every published Docker container port uses 127.0.0.1. It copies the unchanged shared correction SQL into this separate migration chain; the generated copy is ignored by Git. Never deploy the local fixture migrations to the hosted project.

Windows limitation observed with CLI 3.5.0: although the managed endpoints report 127.0.0.1 and Docker container ports bind to it, the CLI's host proxy listeners on 54421/54422/54423 were reported by Windows as 0.0.0.0. Therefore the stack is not verified as network-isolated. Use only the synthetic fixture records; do not expose the ports publicly or load private data. No firewall, certificate or hosted security setting was changed. The initial standard CLI stack was stopped; the managed stack and its pinned services are the environment used for the recorded browser cases.

Open the App at http://127.0.0.1:5181 and Studio at http://127.0.0.1:54423. The App displays a local-test banner and synthetic student identity. The local Vite configuration refuses a nonlocal API URL. Only a local public client key is written to the ignored frontend environment file.

## Prepare and inspect a case

In another terminal, from the repository root:

```powershell
node local-demo/control.mjs case BB-07
node local-demo/control.mjs inspect
```

Refresh the App after preparing a case. Click Complete Quest, acknowledge the success alert, and refresh again. Inspect stored data with the second command. Preparation identifies this checkout's unlinked managed stack, finds its database by Docker labels, and checks a database marker before modifying the disposable fixture; it never takes a hosted URL or arbitrary SQL from the command line.

| Case | Starting XP | Reward | Expected persisted result |
| --- | --- | --- | --- |
| DEMO | 90 | 10 | 100 XP, level 2, one completion |
| BB-06 | 98 | 1 | 99 XP, level 1, one completion |
| BB-07 | 99 | 1 | 100 XP, level 2, one completion |
| BB-08 | 100 | 1 | 101 XP, level 2, one completion |
| BB-17 | 90 | 10 | Trigger rejects after XP reaches 100 inside the transaction; rollback preserves 90 XP and no completion |
| FALSE / NULL | 90 | 10 | Existing incomplete row becomes true, retaining its ID; 100 XP |

BB-17 installs a local test-only trigger. The browser should show an error and keep the quest available. The database checks confirm rollback; the screen alone cannot prove it. Preparing any other case removes the trigger. Finish with `node local-demo/control.mjs case DEMO` so the next demonstration can complete successfully.

## Automated integration checks

```powershell
node --test local-demo/api.test.mjs
```

These checks use the public/anonymous local API role and independently inspect stored data through local PostgreSQL. They cover six reads, the three XP boundaries, retry idempotence, false/null completion rows, transaction rollback, and restricted fixture writes. They do not execute browser cases or establish hosted deployment, real-user ownership, or general concurrency correctness. The 37 component tests and 18 PGlite SQL tests remain separate suites.

The local fixture enables RLS and grants narrowly scoped anonymous writes for the single synthetic profile, because the current app has no sign-in flow. These are test-environment rules, not production policies. See the Windows listener limitation above.

Stop with `pnpm dlx supabase@3.5.0 --workdir local-demo stop`. The normal stop preserves local data. Do not use a database reset, stack destroy, or volume-removal command when you want to preserve the demonstration state.
