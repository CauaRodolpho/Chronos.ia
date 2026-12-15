import type { SimulationFormData } from '../data/simulation'
import { parseCurrency } from './currency.ts'

export function calcMonthlySavings(data: SimulationFormData) {
  const cents = [data.income, data.expenses, data.debts].map((value) =>
    Math.round(parseCurrency(value) * 100),
  )
  return (cents[0] - cents[1] - cents[2]) / 100
}

export function calcRequiredMonthlySavings(
  data: SimulationFormData,
): number | null {
  const months = Number(data.goalDeadline)
  const goalCents = Math.round(parseCurrency(data.goalAmount) * 100)
  if (!Number.isInteger(months) || months < 1 || months > 120 || goalCents <= 0)
    return null
  return Math.ceil(goalCents / months) / 100
}
