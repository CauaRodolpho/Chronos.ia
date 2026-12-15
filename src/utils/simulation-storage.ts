import type { SimulationRecord } from '../data/simulation'
import { isInsight } from './insight.ts'

export function parseSimulationStorage(raw: string | null): SimulationRecord[] {
  if (!raw || raw.length > 2_000_000) return []
  try {
    const rows: unknown = JSON.parse(raw)
    if (!Array.isArray(rows)) return []
    return rows
      .filter((row): row is SimulationRecord => {
        if (!row || typeof row !== 'object') return false
        return (
          [
            'id',
            'income',
            'expenses',
            'debts',
            'goalName',
            'goalAmount',
            'goalDeadline',
          ].every(
            (key) => typeof row[key] === 'string' && row[key].length <= 200,
          ) &&
          Number.isInteger(Number(row.goalDeadline)) &&
          Number(row.goalDeadline) > 0 &&
          Number(row.goalDeadline) <= 120
        )
      })
      .map((row) => ({
        id: row.id,
        income: row.income,
        expenses: row.expenses,
        debts: row.debts,
        goalName: row.goalName,
        goalAmount: row.goalAmount,
        goalDeadline: row.goalDeadline,
        ...(isInsight(row.insight) ? { insight: row.insight } : {}),
      }))
  } catch {
    return []
  }
}
