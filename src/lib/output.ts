function scalar(value: unknown): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'boolean') return value ? 'sim' : 'não'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

function truncate(value: string, width: number): string {
  return value.length <= width ? value : `${value.slice(0, Math.max(1, width - 1))}…`
}

function table(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return 'Nenhum resultado.'
  const keys = [...new Set(rows.flatMap((row) => Object.keys(row).filter((key) => typeof row[key] !== 'object')))].slice(0, 8)
  if (keys.length === 0) return JSON.stringify(rows, null, 2)
  const widths = keys.map((key) => Math.min(36, Math.max(key.length, ...rows.map((row) => scalar(row[key]).length))))
  const line = (values: string[]) => values.map((value, index) => truncate(value, widths[index] ?? 12).padEnd(widths[index] ?? 12)).join('  ')
  return [line(keys.map((key) => key.toUpperCase())), line(widths.map((width) => '─'.repeat(width))), ...rows.map((row) => line(keys.map((key) => scalar(row[key]))))].join('\n')
}

export function formatHuman(data: unknown): string {
  if (Array.isArray(data)) {
    if (data.every((item) => typeof item === 'object' && item !== null && !Array.isArray(item))) return table(data as Record<string, unknown>[])
    return data.map((item) => scalar(item)).join('\n')
  }

  if (typeof data === 'object' && data !== null) {
    const record = data as Record<string, unknown>
    const arrayEntry = Object.entries(record).find(([, value]) => Array.isArray(value))
    if (arrayEntry && Object.keys(record).length <= 4) {
      const [name, rows] = arrayEntry
      const heading = Object.entries(record).filter(([key]) => key !== name).map(([key, value]) => `${key}: ${scalar(value)}`).join('\n')
      const rendered = formatHuman(rows)
      return heading ? `${heading}\n\n${rendered}` : rendered
    }

    return Object.entries(record).map(([key, value]) => {
      if (typeof value === 'object' && value !== null) return `${key}:\n${formatHuman(value).split('\n').map((line) => `  ${line}`).join('\n')}`
      return `${key}: ${scalar(value)}`
    }).join('\n')
  }

  return scalar(data)
}
