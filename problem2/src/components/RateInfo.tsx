                                                                                                import { formatNumber } from '../utils/format'
import { getFallbackTokenIcon, resolveTokenIcon } from '../utils/tokenIcon'

type RateInfoProps = {
  fromToken: string
  toToken: string
  fromPrice?: number
  toPrice?: number
  rate: number
}

export const RateInfo = ({ fromToken, toToken, fromPrice, toPrice, rate }: RateInfoProps) => {
  const fallbackIcon = getFallbackTokenIcon()

  return (
    <div className="rate-box">
      <div className="rate-tokens">
        <img
          src={resolveTokenIcon(fromToken || 'Token')}
          onError={(event) => {
            event.currentTarget.src = fallbackIcon
          }}
          alt={fromToken || 'from token'}
        />
        <span>{fromToken || '--'}</span>
        <span className="arrow">→</span>
        <img
          src={resolveTokenIcon(toToken || 'Token')}
          onError={(event) => {
            event.currentTarget.src = fallbackIcon
          }}
          alt={toToken || 'to token'}
        />
        <span>{toToken || '--'}</span>
      </div>
      <p>
        {fromPrice && toPrice
          ? `1 ${fromToken} = ${formatNumber(rate, 8)} ${toToken}`
          : 'Exchange rate unavailable'}
      </p>
    </div>
  )
}
