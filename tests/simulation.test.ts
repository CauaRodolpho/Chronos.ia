import assert from 'node:assert/strict'
import test from 'node:test'

import {
  calcMonthlySavings,
  calcRequiredMonthlySavings,
} from '../src/utils/simulation.ts'

const data = {
  income: '50,00',
  expenses: '20,00',
  debts: '0,00',
  goalName: 'Reserva',
  goalAmount: '120,00',
  goalDeadline: '12',
}
test('separates available money from required monthly savings', () => {
  assert.equal(calcMonthlySavings(data), 30)
  assert.equal(calcRequiredMonthlySavings(data), 10)
})
test('rounds up cents so installments reach the goal', () => {
  assert.equal(
    calcRequiredMonthlySavings({
      ...data,
      goalAmount: '100,00',
      goalDeadline: '3',
    }),
    33.34,
  )
})
test('retains deficit and avoids fractional cent subtraction', () => {
  assert.equal(
    calcMonthlySavings({
      ...data,
      income: '0,30',
      expenses: '0,10',
      debts: '0,20',
    }),
    0,
  )
  assert.equal(calcMonthlySavings({ ...data, income: '10,00' }), -10)
})
test('rejects zero, fractional or invalid deadlines and empty goals', () => {
  for (const value of ['0', '-1', '1.5', '121', 'invalid'])
    assert.equal(
      calcRequiredMonthlySavings({ ...data, goalDeadline: value }),
      null,
    )
  assert.equal(calcRequiredMonthlySavings({ ...data, goalAmount: '' }), null)
})
