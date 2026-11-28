// Fixture-adapter verification only; this is not Bashir's browser execution.
import assert from 'node:assert/strict'
import { scenarios, createDataset } from './scenarios.mjs'
import { createReadOnlyClient } from './mock-client.mjs'
for (const id of Object.keys(scenarios)) {
  const dataset = createDataset(id)
  const client = createReadOnlyClient(dataset)
  const original = structuredClone(dataset)
  const responses = await Promise.all(Object.keys(dataset).map(table => client.from(table).select('*')))
  assert.equal(responses.length, 6)
  assert.ok(responses.every(r => r.error === null && Array.isArray(r.data)))
  responses[0].data[0].xp = -999
  assert.deepEqual(dataset, original, 'Returned rows must not mutate shared fixtures')
  assert.ok((await client.rpc('complete_quest', {})).error, 'Writes must be disabled')
  assert.deepEqual(dataset, original, 'RPC must not change fixtures')
}
assert.deepEqual(createDataset('BB-02').transactions.map(t => t.amount), [500, 500])
assert.deepEqual(createDataset('BB-03').transactions.map(t => t.amount), [100, 150])
assert.deepEqual(['BB-09', 'BB-10', 'BB-11'].map(id => createDataset(id).profiles[0].xp), [99,100,101])
assert.throws(() => createDataset('unknown'))
console.log('Fixture verification passed: six datasets, immutable reads, disabled writes, and intended boundary values. No browser cases were executed by this script.')
