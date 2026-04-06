// components/CardHeader.tsx
import { IconArrowLeft, IconLock } from './Icons'
import { useLang } from '../LangContext'
import './CardHeader.css'

interface CardHeaderProps {
  step:   number
  total:  number
  onBack: () => void
}

export default function CardHeader({ step, total, onBack }: CardHeaderProps) {
  const { t } = useLang()
  if (step === 1 || step === 6) return <div style={{ minHeight: 4 }} />

  return (
    <div className="card-header">
      <button className="back-btn" onClick={onBack} aria-label={t('header_back')}>
        <IconArrowLeft size={13} />
        {t('header_back')}
      </button>
      <div className="header-right">
        <span className="header-lock" aria-hidden="true"><IconLock size={12} /></span>
        <span className="header-badge">{t('header_step')} {step} {t('header_of')} {total}</span>
      </div>
    </div>
  )
}
