import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { RateInfo } from './components/RateInfo'
import { ReceiveField } from './components/ReceiveField'
import { SwapHeader } from './components/SwapHeader'
import { TokenAmountField } from './components/TokenAmountField'
import { ShineButton } from './components/ShineButton'
import { fetchPriceMap } from './services/currencyService'
import type { PriceMap } from './types/currency'
import { formatNumber } from './utils/format'

function App() {
  const [priceMap, setPriceMap] = useState<PriceMap>({})
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const [fromToken, setFromToken] = useState('')
  const [toToken, setToToken] = useState('')
  const [fromAmount, setFromAmount] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const loadPrices = async () => {
      try {
        const normalized = await fetchPriceMap()

        const tokens = Object.keys(normalized).sort((a, b) => a.localeCompare(b))
        setPriceMap(normalized)
        setFromToken(tokens[0] ?? '')
        setToToken(tokens[1] ?? tokens[0] ?? '')
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error'
        setLoadError(`Failed to load price data: ${message}`)
      } finally {
        setIsLoading(false)
      }
    }

    void loadPrices()
  }, [])

  const tokenOptions = useMemo(
    () => Object.keys(priceMap).sort((a, b) => a.localeCompare(b)),
    [priceMap],
  )

  const fromPrice = fromToken ? priceMap[fromToken] : undefined
  const toPrice = toToken ? priceMap[toToken] : undefined
  const numericAmount = Number(fromAmount)

  const rate = fromPrice && toPrice ? fromPrice / toPrice : 0
  const estimatedReceive = fromPrice && toPrice && numericAmount > 0 ? numericAmount * rate : 0

  const amountError =
    fromAmount.trim() === ''
      ? 'Please enter an amount.'
      : Number.isNaN(numericAmount) || numericAmount <= 0
        ? 'Amount must be a number greater than 0.'
        : ''

  const tokenError = fromToken === toToken ? 'Please choose two different assets.' : ''

  const formError = amountError || tokenError

  const canSubmit = !isLoading && !loadError && !formError && fromToken !== '' && toToken !== ''

  const onSwapDirection = () => {
    setFromToken(toToken)
    setToToken(fromToken)
  }

  const onSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault()
    setIsSubmitted(true)
    if (!canSubmit) return

    alert(
      `Swap submitted:\n${formatNumber(numericAmount)} ${fromToken} → ${formatNumber(estimatedReceive)} ${toToken}`,
    )
  }

  return (
    <main className="swap-page">
      <section className="swap-card card" aria-live="polite">
        <SwapHeader />

        {loadError && <p className="error-banner">{loadError}</p>}

        <form onSubmit={onSubmit} className="swap-form">
          <TokenAmountField
            label="From"
            amount={fromAmount}
            token={fromToken}
            tokens={tokenOptions}
            onAmountChange={setFromAmount}
            onTokenChange={setFromToken}
            disabled={isLoading || Boolean(loadError)}
          />

          <button
            type="button"
            className="switch-btn"
            onClick={onSwapDirection}
            disabled={isLoading || Boolean(loadError)}
            aria-label="Switch assets"
          >
            ⇅
          </button>

          <ReceiveField
            label="To"
            amountText={estimatedReceive > 0 ? formatNumber(estimatedReceive) : '0.00'}
            token={toToken}
            tokens={tokenOptions}
            onTokenChange={setToToken}
            disabled={isLoading || Boolean(loadError)}
          />

          <RateInfo
            fromToken={fromToken}
            toToken={toToken}
            fromPrice={fromPrice}
            toPrice={toPrice}
            rate={rate}
          />

          {(isSubmitted || formError) && formError && <p className="field-error">{formError}</p>}

          <ShineButton
            type="submit"
            disabled={!canSubmit}
            label={isLoading ? 'Loading prices...' : 'Review Swap'}
          />
        </form>
      </section>
    </main>
  )
}

export default App
