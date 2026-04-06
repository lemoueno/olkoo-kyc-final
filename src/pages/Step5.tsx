import { useState, KeyboardEvent } from 'react'
import Button from '../components/Button'
import { IconClipboard, IconCheck, IconShield } from '../components/Icons'
import { FormData, IDType } from '../types'
import { useLang } from '../LangContext'
import './Step.css'
import './Step5.css'

function formatDate(str: string): string {
  if (!str) return '—'
  const [y, m, d] = str.split('-')
  return `${d}/${m}/${y}`
}

interface Step5Props {
  form:       FormData
  selectedID: IDType
  onEdit:     (step: number) => void
  onSubmit:   () => void
}

export default function Step5({ form, selectedID, onEdit, onSubmit }: Step5Props) {
  const { t } = useLang()
  const [declared, setDeclared] = useState(false)

  const toggle = () => setDeclared(d => !d)
  const onKey  = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle() }
  }

  const ID_LABELS: Record<IDType, string> = {
    passport: t('step3_passport'),
    driver:   t('step3_driver'),
    card:     t('step3_card'),
  }

  const rows: { label: string; value: string; step: number }[] = [
    { label: t('step5_fullname'), value: `${form.fname} ${form.lname}`.trim() || '—', step: 2 },
    { label: t('step5_dob'),      value: formatDate(form.dob),                         step: 2 },
    { label: t('step5_nat'),      value: form.nationality || '—',                      step: 2 },
    { label: t('step5_address'),  value: [form.address, form.city, form.postal].filter(Boolean).join(', ') || '—', step: 2 },
    { label: t('step5_idtype'),   value: ID_LABELS[selectedID],                        step: 3 },
  ]

  return (
    <div className="step">
      <div className="step-icon"><IconClipboard size={24} /></div>
      <h1 className="step-title">{t('step5_title')}</h1>
      <p className="step-subtitle">{t('step5_subtitle')}</p>

      <div className="review-table w100" role="table" aria-label={t('step5_title')}>
        <div className="review-header" role="row">
          <span role="columnheader">{t('step5_field')}</span>
          <span role="columnheader">{t('step5_value')}</span>
          <span role="columnheader"><span className="sr-only">{t('step5_action')}</span></span>
        </div>
        {rows.map(({ label, value, step }) => (
          <div key={label} className="review-row" role="row">
            <span className="review-key" role="cell">{label}</span>
            <span className="review-val" role="cell">{value}</span>
            <button className="edit-btn" role="cell" onClick={() => onEdit(step)} aria-label={`${t('step5_edit')} ${label}`}>
              {t('step5_edit')}
            </button>
          </div>
        ))}
      </div>

      <div
        className="declaration-row"
        role="checkbox"
        aria-checked={declared}
        tabIndex={0}
        onClick={toggle}
        onKeyDown={onKey}
        aria-label={t('step5_declaration')}
      >
        <span className={`consent-box${declared ? ' checked' : ''}`} aria-hidden="true">
          {declared && <IconCheck size={9} color="white" />}
        </span>
        <span className="declaration-text">{t('step5_declaration')}</span>
      </div>

      <div className="w100" style={{ marginTop: 6 }}>
        <Button onClick={onSubmit} disabled={!declared}>
          <IconShield size={15} /> {t('step5_btn')}
        </Button>
      </div>
    </div>
  )
}
