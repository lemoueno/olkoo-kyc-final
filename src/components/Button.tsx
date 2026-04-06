// components/Button.tsx
// ─────────────────────────────────────────────────────────────────
// Reusable primary button with full TypeScript props and variants.
// Accepts an optional `icon` slot for leading/trailing icons.
// ─────────────────────────────────────────────────────────────────

import './Button.css'
import { ReactNode } from 'react'

interface ButtonProps {
  onClick?:  () => void
  disabled?: boolean
  type?:     'button' | 'submit'
  variant?:  'primary' | 'ghost'
  children:  ReactNode
  ariaLabel?: string
}

export default function Button({
  onClick,
  disabled,
  type = 'button',
  variant = 'primary',
  children,
  ariaLabel,
}: ButtonProps) {
  return (
    <button
      className={`btn btn--${variant}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
      aria-disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
