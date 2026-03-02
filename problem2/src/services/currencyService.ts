import type { CurrencyRow, PriceMap } from '../types/currency'

const CURRENCY_ENDPOINT = '/currency.json'

const getLatestByCurrency = (rows: CurrencyRow[]): PriceMap => {
  const latestByCurrency = new Map<string, CurrencyRow>()

  for (const row of rows) {
    if (!row.currency || typeof row.price !== 'number' || row.price <= 0) continue

    const existing = latestByCurrency.get(row.currency)
    if (!existing || new Date(row.date).getTime() >= new Date(existing.date).getTime()) {
      latestByCurrency.set(row.currency, row)
    }
  }

  const normalized: PriceMap = {}
  latestByCurrency.forEach((row, key) => {
    normalized[key] = row.price
  })

  return normalized
}

export const fetchPriceMap = async (): Promise<PriceMap> => {
  const response = await fetch(CURRENCY_ENDPOINT)

  if (!response.ok) {
    throw new Error(`Cannot load currency data (HTTP ${response.status})`)
  }

  const data = (await response.json()) as CurrencyRow[]

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('Currency data is empty or invalid JSON format')
  }

  return getLatestByCurrency(data)
}
