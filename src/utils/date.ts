const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })

/** '2025-03' -> Date for March 1st, 2025 */
function parseYearMonth(value: string): Date {
  const [year, month] = value.split('-').map(Number)
  return new Date(year, month - 1, 1)
}

/** '2025-03' -> 'Mar 2025' */
export function formatYearMonth(value: string): string {
  return monthFormatter.format(parseYearMonth(value))
}

/**
 * Human-readable length between two months, counting both ends.
 * Without `end`, counts up to the current month.
 * ('2024-11', '2025-02') -> '4 mos'
 */
export function formatDuration(start: string, end?: string): string {
  const from = parseYearMonth(start)
  const to = end ? parseYearMonth(end) : new Date()

  const totalMonths =
    (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth()) + 1

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts = [
    years > 0 && `${years} ${years === 1 ? 'yr' : 'yrs'}`,
    months > 0 && `${months} ${months === 1 ? 'mo' : 'mos'}`,
  ]
  return parts.filter(Boolean).join(' ')
}
