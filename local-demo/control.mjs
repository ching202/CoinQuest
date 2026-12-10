import { execFileSync, spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

export const profileId = '00000000-0000-4000-8000-000000000001'
export const questId = '10000000-0000-4000-8000-000000000001'
export const root = fileURLToPath(new URL('../', import.meta.url))
let container
let localStatus

export function sql(query) {
  if (!container) {
    const config = status()
    const matches = execFileSync('docker', ['ps', '--filter', `label=com.supabase.stack=${config.stackId}`, '--filter', 'label=com.supabase.service=database', '--format', '{{.ID}}'], { encoding: 'utf8', windowsHide: true }).trim().split(/\r?\n/)
    if (matches.length !== 1 || !/^[a-f0-9]+$/.test(matches[0])) throw new Error('Expected exactly one database container for this local stack')
    container = matches[0]
  }
  return execFileSync('docker', ['exec', '-i', container, 'psql', '-U', 'postgres', '-d', 'postgres', '-X', '-v', 'ON_ERROR_STOP=1', '-At'], {
    input: query, encoding: 'utf8', windowsHide: true,
  }).trim()
}

export function verifyLocal() {
  const marker = sql('select name from local_test.environment;')
  if (marker !== 'coinquest-local-final-disposable') throw new Error('Refusing to modify an unrecognized database')
}

export function status() {
  if (localStatus) return localStatus
  // Constant command: no caller-provided shell text or hosted project identifiers.
  const result = spawnSync('pnpm dlx supabase@3.5.0 --workdir local-demo status --output-format json', {
    shell: true, cwd: root, encoding: 'utf8', windowsHide: true,
  })
  if (result.status !== 0) throw new Error('Local Supabase is not ready: ' + result.stderr)
  const report = JSON.parse(result.stdout)
  if (report.linked_project || report.readiness !== 'ready' ||
      resolve(report.identity?.project_root || '').toLowerCase() !== resolve(root, 'local-demo').toLowerCase()) {
    throw new Error('Expected the ready, unlinked managed stack for this checkout')
  }
  for (const endpoint of Object.values(report.endpoints)) {
    if (endpoint.address !== '127.0.0.1') throw new Error('A managed endpoint is not loopback-only')
  }
  const value = report.env
  if (value.API_URL !== 'http://127.0.0.1:54421') throw new Error('Expected loopback API on port 54421')
  localStatus = { ...value, stackId: report.identity.id }
  return localStatus
}

export function prepareCase(name) {
  const cases = { DEMO: [90, 10], 'BB-06': [98, 1], 'BB-07': [99, 1], 'BB-08': [100, 1], 'BB-17': [90, 10], FALSE: [90, 10], NULL: [90, 10] }
  if (!Object.hasOwn(cases, name)) throw new Error('Case must be DEMO, BB-06, BB-07, BB-08, BB-17, FALSE or NULL')
  verifyLocal()
  const [xp, reward] = cases[name]
  sql(`set client_min_messages = warning; begin;
    drop trigger if exists local_reject_completion on public.user_quests;
    drop function if exists local_test.reject_completion();
    delete from public.user_quests where user_id = '${profileId}';
    update public.profiles set xp = ${xp}, level = ${Math.floor(xp / 100) + 1} where id = '${profileId}';
    update public.quests set xp_reward = ${reward} where id = '${questId}';
    ${['FALSE', 'NULL'].includes(name) ? `insert into public.user_quests(user_id, quest_id, completed) values ('${profileId}', '${questId}', ${name});` : ''}
    commit;`)
  if (name === 'BB-17') {
    sql(`create function local_test.reject_completion() returns trigger language plpgsql security invoker as $$
      begin
        if (select xp from public.profiles where id = new.user_id) is distinct from 100 then
          raise exception 'Failure setup did not reach the expected XP update';
        end if;
        raise exception 'LOCAL TEST: completion rejected after XP reached 100';
      end; $$;
      create trigger local_reject_completion before insert or update on public.user_quests
      for each row execute function local_test.reject_completion();`)
  }
  return { case: name, initialXp: xp, reward, failureAfterXpUpdate: name === 'BB-17' }
}

export function inspect() {
  verifyLocal()
  return JSON.parse(sql(`select json_build_object(
    'profile', (select row_to_json(p) from (select xp, level from public.profiles where id = '${profileId}') p),
    'completions', (select coalesce(json_agg(row_to_json(q)), '[]'::json) from (select id, user_id, quest_id, completed from public.user_quests where user_id = '${profileId}') q),
    'failureTrigger', exists(select 1 from pg_trigger where tgname = 'local_reject_completion')
  );`))
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const action = process.argv[2]
  if (action === 'env') {
    verifyLocal()
    const value = status()
    const file = new URL('../frontend/.env.development.local', import.meta.url)
    const marker = '# CoinQuest disposable local environment'
    let existing = ''
    try { existing = readFileSync(file, 'utf8') } catch (error) { if (error.code !== 'ENOENT') throw error }
    if (existing && !existing.startsWith(marker)) throw new Error('Existing environment file is not managed by this setup')
    const key = value.PUBLISHABLE_KEY || value.ANON_KEY
    if (!key) throw new Error('Local public client key missing')
    writeFileSync(file, `${marker}\nVITE_SUPABASE_URL=${value.API_URL}\nVITE_SUPABASE_ANON_KEY=${key}\n`)
    console.log('Wrote local public client settings. No service-role key is sent to the frontend.')
  } else if (action === 'case') {
    console.log(JSON.stringify(prepareCase(process.argv[3]), null, 2))
  } else if (action === 'inspect') {
    console.log(JSON.stringify(inspect(), null, 2))
  } else {
    throw new Error('Use: node local-demo/control.mjs env | case CASE | inspect')
  }
}
