type ShineButtonProps = {
  label: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export const ShineButton = ({ label, type = 'button', disabled = false }: ShineButtonProps) => {
  return (
    <button type={type} className="btn-shine submit-btn" disabled={disabled}>
      <span>{label}</span>
    </button>
  )
}
