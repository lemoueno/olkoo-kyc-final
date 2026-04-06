import { useState } from 'react'
import Button from '../components/Button'
import { IconCamera, IconCheck, IconArrowRight } from '../components/Icons'
import { useLang } from '../LangContext'
import './Step.css'
import './Step4.css'

interface Step4Props { onNext: () => void }

export default function Step4({ onNext }: Step4Props) {
  const { t } = useLang()
  const [captured, setCaptured] = useState(false)

  const TIPS = [t('step4_tip1'), t('step4_tip2'), t('step4_tip3')]

  function takeSelfie() {
    setCaptured(true)
    setTimeout(onNext, 550)
  }

  return (
    <div className="step">
      <div className="step-icon"><IconCamera size={24} /></div>
      <h1 className="step-title">{t('step4_title')}</h1>
      <p className="step-subtitle">{t('step4_subtitle')}</p>

      <div
        className="camera-frame"
        role="img"
        aria-label={captured ? t('step4_aria_done') : t('step4_aria_ready')}
      >
        <div className="camera-grid" aria-hidden="true" />
        <div className="face-corners" aria-hidden="true">
          <div className="corner tl" /><div className="corner tr" />
          <div className="corner bl" /><div className="corner br" />
        </div>
        <div className="face-oval" aria-hidden="true">
          <span className="face-emoji">{captured ? '😊' : '🧑'}</span>
        </div>
        <div className="camera-hint" aria-hidden="true">
          {captured ? t('step4_cam_captured') : t('step4_cam_hint')}
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {captured ? t('step4_sr_done') : ''}
      </div>

      <div className="tips w100" role="list" aria-label={t('step4_title')}>
        {TIPS.map(tip => (
          <div key={tip} className="tip" role="listitem">
            <span className="tip-dot" aria-hidden="true"><IconCheck size={9} color="var(--success)" /></span>
            {tip}
          </div>
        ))}
      </div>

      <div className="w100">
        <Button onClick={takeSelfie} disabled={captured}>
          {captured
            ? t('step4_btn_done')
            : <><IconCamera size={15} /> {t('step4_btn')}</>
          }
          {!captured && <IconArrowRight size={14} />}
        </Button>
      </div>
    </div>
  )
}
