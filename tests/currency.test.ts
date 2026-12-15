import assert from 'node:assert/strict'
import test from 'node:test'

import { formatCurrencyMask, parseCurrency } from '../src/utils/currency.ts'
test('máscara preserva centavos, colagem formatada e valores grandes', () => {
  for (const [input, expected] of [
    ['500000', 5000],
    ['R$ 1.234,56', 1234.56],
    ['123', 1.23],
    ['0', 0],
  ] as const) {
    assert.equal(parseCurrency(formatCurrencyMask(input)), expected)
  }
  assert.equal(formatCurrencyMask(''), '')
})
