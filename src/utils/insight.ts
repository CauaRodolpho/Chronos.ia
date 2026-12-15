export function isInsight(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  const text = (key: string) =>
    !!v[key] &&
    typeof v[key] === 'object' &&
    typeof (v[key] as Record<string, unknown>).content === 'string'
  const list = (key: string) =>
    !!v[key] &&
    typeof v[key] === 'object' &&
    Array.isArray((v[key] as Record<string, unknown>).items) &&
    ((v[key] as Record<string, unknown>).items as unknown[]).every(
      (x) => typeof x === 'string',
    )
  const feasibility = v.feasibility as Record<string, unknown> | undefined
  return (
    text('feasibility') &&
    ['viable', 'needs_adjustment', 'unfeasible'].includes(
      String(feasibility?.status),
    ) &&
    text('diagnosis') &&
    text('motivation') &&
    list('suggestions') &&
    list('extraIncome') &&
    list('investment')
  )
}
