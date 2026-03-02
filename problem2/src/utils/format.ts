export const formatNumber = (value: number, maxFraction = 6) =>
  new Intl.NumberFormat('en-US', {
    maximumFractionDigits: maxFraction,
  }).format(value)
