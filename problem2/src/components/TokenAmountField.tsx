type TokenAmountFieldProps = {
  label: string
  amount: string
  token: string
  tokens: string[]
  onAmountChange: (value: string) => void
  onTokenChange: (value: string) => void
  disabled?: boolean
}

export const TokenAmountField = ({
  label,
  amount,
  token,
  tokens,
  onAmountChange,
  onTokenChange,
  disabled,
}: TokenAmountFieldProps) => {
  return (
    <label className="field-block">
      <span className="field-label">{label}</span>
      <div className="token-row">
        <input
          type="number"
          min="0"
          step="any"
          value={amount}
          onChange={(event) => onAmountChange(event.target.value)}
          className="amount-input"
          placeholder="0.00"
          disabled={disabled}
        />

        <select
          value={token}
          onChange={(event) => onTokenChange(event.target.value)}
          className="token-select"
          disabled={disabled}
        >
          {tokens.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </label>
  )
}
