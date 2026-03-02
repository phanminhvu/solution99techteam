type ReceiveFieldProps = {
  label: string
  amountText: string
  token: string
  tokens: string[]
  onTokenChange: (value: string) => void
  disabled?: boolean
}

export const ReceiveField = ({
  label,
  amountText,
  token,
  tokens,
  onTokenChange,
  disabled,
}: ReceiveFieldProps) => {
  return (
    <label className="field-block">
      <span className="field-label">{label}</span>
      <div className="token-row readonly-row">
        <output className="amount-output">{amountText}</output>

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
