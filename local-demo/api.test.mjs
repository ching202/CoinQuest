import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createRequire } from 'node:module'
import { inspect, prepareCase, profileId, questId, sql, status, verifyLocal } from './control.mjs'

const { createClient } = createRequire(new URL('../frontend/package.json', import.meta.url))('@supabase/supabase-js')
let client
before(() => {
  verifyLocal()
  const config = status()
  client = createClient(config.API_URL, config.PUBLISHABLE_KEY || config.ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
})
after(() => { prepareCase('DEMO') })
const complete = () => client.rpc('complete_quest', { p_user_id: profileId, p_quest_id: questId })

test('LOCAL-01 all six App reads succeed through the real anonymous Data API', async () => {
  for (const table of ['profiles', 'quests', 'transactions', 'savings_goals', 'achievements', 'user_quests']) {
    const { data, error } = await client.from(table).select('*')
    assert.equal(error, null, table + ': ' + JSON.stringify(error))
    assert.ok(Array.isArray(data))
  }
})

for (const [name, xp, level] of [['BB-06', 99, 1], ['BB-07', 100, 2], ['BB-08', 101, 2]]) {
  test(`LOCAL-${name} real RPC persists XP ${xp}, level ${level}, and awards a retry only once`, async () => {
    prepareCase(name)
    const first = await complete()
    assert.equal(first.error, null, JSON.stringify(first.error))
    assert.deepEqual(first.data.profile, { xp, level })
    assert.equal(first.data.awarded_xp, 1)
    const retry = await complete()
    assert.equal(retry.error, null)
    assert.equal(retry.data.awarded_xp, 0)
    assert.equal(retry.data.already_completed, true)
    const stored = inspect()
    assert.deepEqual(stored.profile, { xp, level })
    assert.equal(stored.completions.length, 1)
    assert.equal(stored.completions[0].completed, true)
    assert.equal(stored.completions[0].id, first.data.completion.id)
  })
}

for (const state of ['FALSE', 'NULL']) {
  test(`LOCAL-D002 ${state} record is completed in place through RPC`, async () => {
    prepareCase(state)
    const originalId = inspect().completions[0].id
    const { data, error } = await complete()
    assert.equal(error, null, JSON.stringify(error))
    assert.equal(data.completion.id, originalId)
    assert.equal(data.completion.completed, true)
    assert.deepEqual(inspect().profile, { xp: 100, level: 2 })
    assert.equal(inspect().completions.length, 1)
  })
}

test('LOCAL-BB-17 trigger fails after XP=100, real API returns error, database rolls back to XP=90', async () => {
  prepareCase('BB-17')
  const { data, error } = await complete()
  assert.equal(data, null)
  assert.match(error?.message || '', /LOCAL TEST: completion rejected after XP reached 100/)
  assert.deepEqual(inspect().profile, { xp: 90, level: 1 })
  assert.deepEqual(inspect().completions, [])
  console.log('Rollback evidence:', JSON.stringify({ error: error.message, stored: inspect() }))
})

test('LOCAL-ACCESS local API cannot edit quest rewards or insert arbitrary profiles', async () => {
  prepareCase('DEMO')
  const update = await client.from('quests').update({ xp_reward: 999 }).eq('id', questId)
  assert.ok(update.error)
  const insert = await client.from('profiles').insert({ username: 'unexpected' })
  assert.ok(insert.error)
  assert.equal(sql(`select xp_reward from public.quests where id = '${questId}'`), '10')
  assert.equal(sql('select count(*) from public.profiles'), '1')
})
