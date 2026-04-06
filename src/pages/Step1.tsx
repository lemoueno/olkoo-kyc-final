import { useState, KeyboardEvent } from 'react'
import Button from '../components/Button'
import { IconShield, IconUser, IconID, IconCamera, IconCheck, IconLock, IconArrowRight } from '../components/Icons'
import { useLang } from '../LangContext'
import './Step.css'
import './Step1.css'

interface Step1Props { onNext: () => void }

export default function Step1({ onNext }: Step1Props) {
  const { t } = useLang()
  const [consented, setConsented] = useState(false)

  const toggle = () => setConsented(c => !c)
  const onKey  = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle() }
  }

  const STEPS = [
    { icon: <IconUser size={15} />,   text: t('step1_item_personal') },
    { icon: <IconID size={15} />,     text: t('step1_item_id') },
    { icon: <IconCamera size={15} />, text: t('step1_item_selfie') },
  ]

  return (
    <div className="step step--welcome">
      <div className="welcome-art" aria-hidden="true"><IconShield size={40} /></div>
      <h1 className="step-title">{t('step1_title')}</h1>
      <p className="step-subtitle">{t('step1_subtitle')}</p>

      <div className="welcome-steps w100" role="list" aria-label={t('step1_collect_label')}>
        {STEPS.map(({ icon, text }) => (
          <div key={text} className="welcome-step-item" role="listitem">
            <span className="welcome-step-icon" aria-hidden="true">{icon}</span>
            {text}
          </div>
        ))}
      </div>

      <div
        className="consent-row"
        role="checkbox"
        aria-checked={consented}
        tabIndex={0}
        onClick={toggle}
        onKeyDown={onKey}
      >
        <span className={`consent-box${consented ? ' checked' : ''}`} aria-hidden="true">
          {consented && <IconCheck size={9} color="white" />}
        </span>
        <span className="consent-text">
          {t('step1_consent')}{' '}
          <a href="#" className="consent-link" onClick={e => e.preventDefault()} tabIndex={-1}>
            {t('step1_privacy')}
          </a>{' '}
          {t('step1_consent2')}
        </span>
      </div>

      <div className="w100">
        <Button onClick={onNext} disabled={!consented} ariaLabel={t('step1_btn')}>
          {t('step1_btn')} <IconArrowRight size={14} />
        </Button>
      </div>

      <p className="welcome-secure">
        <IconLock size={11} /> {t('step1_secure')}
      </p>
    </div>
  )
}
