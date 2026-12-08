// Fixture-adapter verification only; this is not Bashir's browser execution.
import assert from 'node:assert/strict'
import { scenarios, createDataset, getScenario } from './scenarios.mjs'
import { createReadOnlyClient } from './mock-client.mjs'
for (const id of Object.keys(scenarios)) {
  const dataset = createDataset(id)
  const scenario = getScenario(id)
  const client = createReadOnlyClient(dataset, { errors: scenario.errors })
  const original = structuredClone(dataset)
  const responses = await Promise.all(Object.keys(dataset).map(table => client.from(table).select('*')))
  assert.equal(responses.length, 6)
  Object.keys(dataset).forEach((table, i) => {
    if (scenario.errors?.[table]) {
      assert.equal(responses[i].data, null)
      assert.deepEqual(responses[i].error, scenario.errors[table])
    } else assert.ok(responses[i].error === null && Array.isArray(responses[i].data))
  })
  responses[0].data[0].xp = -999
  assert.deepEqual(dataset, original, 'Returned rows must not mutate shared fixtures')
  assert.ok((await client.rpc('complete_quest', {})).error, 'Writes must be disabled')
  assert.deepEqual(dataset, original, 'RPC must not change fixtures')
}
assert.deepEqual(createDataset('BB-02').transactions.map(t => t.amount), [500, 500])
assert.deepEqual(createDataset('BB-03').transactions.map(t => t.amount), [100, 150])
assert.deepEqual(['BB-09', 'BB-10', 'BB-11'].map(id => createDataset(id).profiles[0].xp), [99,100,101])
assert.throws(() => createDataset('unknown'))
assert.deepEqual(createDataset('BB-04').transactions.map(t => [t.type,t.amount]), [['expense',50]])
assert.deepEqual(createDataset('BB-05').transactions, [])
assert.deepEqual(['BB-12','BB-13','BB-14'].map(id => createDataset(id).savings_goals[0].current_amount), [99,100,101])
assert.equal(createDataset('BB-15').user_quests[0].completed, true)
assert.equal(createDataset('BB-16').user_quests[0].completed, false)
assert.throws(() => createReadOnlyClient(createDataset('BB-05')).from('unknown'))
console.log(`Fixture verification passed: ${Object.keys(scenarios).length} datasets, immutable reads, disabled writes, isolated read errors and intended boundary values. No browser cases were executed by this script.`)
