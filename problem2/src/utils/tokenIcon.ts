const FALLBACK_ICON = '/tokens/Token.svg'

const buildIconCandidates = (symbol: string): string[] => {
  const compact = symbol.replace(/\s+/g, '')

  return [
    compact,
    symbol,
    compact.toUpperCase(),
    compact.toLowerCase(),
    compact[0]?.toUpperCase() + compact.slice(1),
    compact[0]?.toLowerCase() + compact.slice(1),
    compact.replace(/_/g, '-'),
    compact.replace(/-/g, '_'),
  ].filter(Boolean)
}

export const resolveTokenIcon = (symbol: string): string => {
  const candidates = buildIconCandidates(symbol)
  return `/tokens/${candidates[0]}.svg`
}

export const getFallbackTokenIcon = () => FALLBACK_ICON
