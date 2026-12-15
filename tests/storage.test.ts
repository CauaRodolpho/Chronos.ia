import assert from 'node:assert/strict'
import test from 'node:test'

import { isInsight } from '../src/utils/insight.ts'
import { parseSimulationStorage } from '../src/utils/simulation-storage.ts'

test('corrupt or mismatched local history never crashes the page', () => {
  for (const raw of [null, '{invalid', '{}', 'null', '[{},null,42]'])
    assert.deepEqual(parseSimulationStorage(raw), [])
})
test('keeps valid records but discards malformed cached AI content', () => {
  const row = {
    id: 'example',
    income: '50,00',
    expenses: '20,00',
    debts: '0,00',
    goalName: 'Meta',
    goalAmount: '120,00',
    goalDeadline: '12',
    insight: { broken: true },
  }
  assert.equal(parseSimulationStorage(JSON.stringify([row])).length, 1)
  assert.equal(
    parseSimulationStorage(JSON.stringify([row]))[0].insight,
    undefined,
  )
})
test('external AI structure must have the expected text and arrays', () => {
  assert.equal(isInsight({}), false)
  assert.equal(
    isInsight({
      feasibility: { status: 'viable', content: 'ok' },
      diagnosis: { content: 'ok' },
      motivation: { content: 'ok' },
      suggestions: { items: ['ok'] },
      extraIncome: { items: [] },
      investment: { items: [] },
    }),
    true,
  )
})
