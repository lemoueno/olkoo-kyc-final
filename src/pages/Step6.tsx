import { useState, useEffect } from 'react'
import { IconCheck } from '../components/Icons'
import { useLang } from '../LangContext'
import './Step.css'
import './Step6.css'

export default function Step6() {
  const { t } = useLang()
  const [done, setDone]       = useState(false)
  const [animKey, setAnimKey] = useState(0)

  useEffect(() => {
    setAnimKey(k => k + 1)
    const timer = setTimeout(() => setDone(true), 3700)
    return () => clearTimeout(timer)
  }, [])

  const nextItems = [t('step6_next1'), t('step6_next2'), t('step6_next3')]

  return (
    <div className="step step--processing">
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {done ? t('step6_sr_done') : t('step6_sr_wait')}
      </div>

      <div className="shield-wrap">
        {done ? (
          <>
            <div className="done-ring" role="img" aria-label={t('step6_aria_done')}>
              <div className="done-icon">
                <IconCheck size={34} color="var(--ndop-teal)" />
              </div>
            </div>
            <h1 className="step-title" style={{ marginBottom: 6 }}>{t('step6_done_title')}</h1>
            <p className="processing-sub">{t('step6_done_sub')}</p>
            <div className="next-steps" aria-label={t('step6_next_title')}>
              <div className="next-steps__title">{t('step6_next_title')}</div>
              {nextItems.map(item => (
                <div key={item} className="next-step-item">
                  <span className="tip-dot" aria-hidden="true">
                    <IconCheck size={9} color="var(--ndop-teal)" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Shield SVG — Digital Ndop palette: deep indigo body, gold checkmark */}
            <svg
              className="shield-svg"
              viewBox="0 0 100 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label={t('step6_sr_wait')}
            >
              {/* Shadow ellipse */}
              <ellipse cx="50" cy="103" rx="32" ry="7" fill="#0B1E36" opacity=".18"/>
              {/* Outer shield — Ndop Indigo */}
              <path d="M50 8 L86 23 L86 54 C86 74 68 88 50 97 C32 88 14 74 14 54 L14 23 Z" fill="#0B1E36"/>
              {/* Inner shield — slightly lighter indigo */}
              <path d="M50 15 L79 28 L79 54 C79 71 63 83 50 91 C37 83 21 71 21 54 L21 28 Z" fill="#1B3B66"/>
              {/* Gold Ndop geometric accent band */}
              <path d="M50 15 L79 28 L79 32 L50 19 L21 32 L21 28 Z" fill="#D4A843" opacity=".70"/>
              {/* Checkmark — Royal Gold */}
              <path d="M35 53 L45 64 L66 41" stroke="#D4A843" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            <div
              className="progress-bar-wrap"
              role="progressbar"
              aria-label={t('step6_processing_title')}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div key={animKey} className="progress-bar" />
            </div>

            <h1 className="step-title" style={{ marginBottom: 6 }}>{t('step6_processing_title')}</h1>
            <p className="processing-sub">{t('step6_processing_sub')}</p>
            <p className="processing-patience">{t('step6_patience')}</p>
          </>
        )}
      </div>
    </div>
  )
}
