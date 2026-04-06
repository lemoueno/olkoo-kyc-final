// components/Stepper.tsx
import { useLang } from '../LangContext'
import './Stepper.css'

interface StepperProps { current: number; total: number }

export default function Stepper({ current, total }: StepperProps) {
  const { t } = useLang()
  return (
    <div
      className="stepper-wrap"
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`${t('stepper_step')} ${current} ${t('stepper_of')} ${total}`}
    >
      <div className="stepper" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1
          const isDone = n < current
          const isActive = n === current
          const dotClass = ['dot', isDone ? 'done' : '', isActive ? 'active' : ''].filter(Boolean).join(' ')
          return (
            <span key={n} style={{ display: 'flex', alignItems: 'center', flex: n < total ? '1' : '0 0 auto' }}>
              <span className={dotClass}>
                {isDone ? '✓' : n}
              </span>
              {n < total && <span className={`line${isDone ? ' done' : ''}`} />}
            </span>
          )
        })}
      </div>
      <div className="step-label">{t('stepper_step')} {current} {t('stepper_of')} {total}</div>
    </div>
  )
}
