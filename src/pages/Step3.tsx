import { useState, useRef, KeyboardEvent } from 'react'
import Button from '../components/Button'
import { IconID, IconUpload, IconCheck, IconArrowRight } from '../components/Icons'
import { IDType, UploadSide, UploadState } from '../types'
import { useLang } from '../LangContext'
import './Step.css'
import './Step3.css'

const MAX_FILE_MB = 10
const ACCEPTED    = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf']

interface Step3Props {
  selectedID: IDType
  onSelectID: (id: IDType) => void
  onNext:     () => void
}

export default function Step3({ selectedID, onSelectID, onNext }: Step3Props) {
  const { t } = useLang()
  const [uploads, setUploads] = useState<UploadState>({ front: null, back: null })
  const [fileErrors, setFileErrors] = useState<Partial<Record<UploadSide, string>>>({})

  const frontRef = useRef<HTMLInputElement>(null)
  const backRef  = useRef<HTMLInputElement>(null)
  const refs: Record<UploadSide, React.RefObject<HTMLInputElement | null>> = { front: frontRef, back: backRef }

  const ID_TYPES: { key: IDType; emoji: string; label: string }[] = [
    { key: 'passport', emoji: '🛂', label: t('step3_passport') },
    { key: 'driver',   emoji: '🪪', label: t('step3_driver') },
    { key: 'card',     emoji: '💳', label: t('step3_card') },
  ]

  const TIPS = [t('step3_tip1'), t('step3_tip2'), t('step3_tip3')]

  function handleFile(side: UploadSide, file: File | undefined) {
    if (!file) return
    if (!ACCEPTED.includes(file.type)) {
      setFileErrors(prev => ({ ...prev, [side]: t('step3_err_type') }))
      return
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setFileErrors(prev => ({ ...prev, [side]: t('step3_err_size') }))
      return
    }
    setFileErrors(prev => ({ ...prev, [side]: undefined }))
    setUploads(prev => ({ ...prev, [side]: file.name }))
  }

  const triggerUpload = (side: UploadSide) => refs[side].current?.click()
  const isReady = !!uploads.front && !!uploads.back

  const sides: { side: UploadSide; label: string; hint: string }[] = [
    { side: 'front', label: t('step3_front'), hint: t('step3_front_hint') },
    { side: 'back',  label: t('step3_back'),  hint: t('step3_back_hint') },
  ]

  return (
    <div className="step">
      <div className="step-icon"><IconID size={24} /></div>
      <h1 className="step-title">{t('step3_title')}</h1>
      <p className="step-subtitle">{t('step3_subtitle')}</p>

      <div className="id-types w100" role="radiogroup" aria-label={t('step3_title')}>
        {ID_TYPES.map(({ key, emoji, label }) => (
          <div
            key={key}
            className={`id-type${selectedID === key ? ' selected' : ''}`}
            role="radio"
            aria-checked={selectedID === key}
            tabIndex={0}
            onClick={() => onSelectID(key)}
            onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
              if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onSelectID(key) }
            }}
          >
            <span className={`id-check${selectedID === key ? ' visible' : ''}`} aria-hidden="true">
              <IconCheck size={9} color="white" />
            </span>
            <div className="id-img" aria-hidden="true">{emoji}</div>
            <div className="id-label">{label}</div>
          </div>
        ))}
      </div>

      <div className="upload-grid w100">
        {sides.map(({ side, label, hint }) => {
          const uploaded = !!uploads[side]
          const errMsg   = fileErrors[side]
          return (
            <div key={side}>
              <div
                className={`upload-zone${uploaded ? ' uploaded' : ''}${errMsg ? ' upload-zone--err' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`${label} — ${uploaded ? uploads[side] : hint}`}
                onClick={() => triggerUpload(side)}
                onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
                  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); triggerUpload(side) }
                }}
              >
                {uploaded ? (
                  <>
                    <span className="upload-check" aria-hidden="true"><IconCheck size={20} color="var(--success)" /></span>
                    <div className="upload-label">{label}</div>
                    <div className="upload-filename">{uploads[side]}</div>
                    <span className="upload-relink">{t('step3_change')}</span>
                  </>
                ) : (
                  <>
                    <span className="upload-icon" aria-hidden="true"><IconUpload size={22} /></span>
                    <div className="upload-label">{label}</div>
                    <div className="upload-hint">{hint}</div>
                    <span className="upload-cta">{t('step3_choose')}</span>
                  </>
                )}
              </div>
              {errMsg && <div className="err-msg" role="alert" style={{ marginTop: 4 }}>{errMsg}</div>}
              <input
                type="file"
                ref={refs[side] as React.RefObject<HTMLInputElement>}
                style={{ display: 'none' }}
                accept={ACCEPTED.join(',')}
                aria-label={`${label} file input`}
                onChange={e => handleFile(side, e.target.files?.[0])}
              />
            </div>
          )
        })}
      </div>

      <div className="tips w100" role="list" aria-label="Photo guidelines">
        {TIPS.map(tip => (
          <div key={tip} className="tip" role="listitem">
            <span className="tip-dot" aria-hidden="true"><IconCheck size={9} color="var(--success)" /></span>
            {tip}
          </div>
        ))}
      </div>

      <div className="w100">
        <Button disabled={!isReady} onClick={onNext}>
          {t('step3_btn')} <IconArrowRight size={14} />
        </Button>
        {!isReady && <p className="upload-note" aria-live="polite">{t('step3_note')}</p>}
      </div>
    </div>
  )
}
