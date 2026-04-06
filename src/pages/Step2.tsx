import { useState, useCallback } from 'react'
import Button from '../components/Button'
import { IconUser, IconInfo, IconArrowRight } from '../components/Icons'
import { FormData, FormErrors } from '../types'
import { useLang } from '../LangContext'
import './Step.css'
import './Step2.css'

const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Argentina','Australia','Austria','Bangladesh',
  'Belgium','Bolivia','Brazil','Canada','Chile','China','Colombia','Croatia',
  'Czech Republic','Denmark','Ecuador','Egypt','Ethiopia','Finland','France',
  'Germany','Ghana','Greece','Guatemala','Hungary','India','Indonesia','Iran',
  'Iraq','Ireland','Israel','Italy','Japan','Jordan','Kenya','South Korea',
  'Malaysia','Mexico','Morocco','Netherlands','New Zealand','Nigeria','Norway',
  'Pakistan','Peru','Philippines','Poland','Portugal','Romania','Russia',
  'Saudi Arabia','Serbia','Singapore','South Africa','Spain','Sri Lanka',
  'Sweden','Switzerland','Taiwan','Thailand','Turkey','Uganda','Ukraine',
  'United Arab Emirates','United Kingdom','United States','Uruguay',
  'Venezuela','Vietnam','Other',
]

interface Step2Props {
  form:     FormData
  onChange: (key: keyof FormData, val: string) => void
  onNext:   () => void
}

export default function Step2({ form, onChange, onNext }: Step2Props) {
  const { t } = useLang()
  const [errors, setErrors] = useState<FormErrors>({})

  const maxDob = (() => {
    const d = new Date()
    d.setFullYear(d.getFullYear() - 18)
    return d.toISOString().split('T')[0]
  })()

  const validate = useCallback(() => {
    const e: FormErrors = {}
    if (!form.fname.trim()) e.fname = t('step2_err_fname')
    if (!form.lname.trim()) e.lname = t('step2_err_lname')
    if (!form.dob) {
      e.dob = t('step2_err_dob_req')
    } else {
      const age = (Date.now() - new Date(form.dob).getTime()) / (365.25 * 86400000)
      if (age < 18)  e.dob = t('step2_err_dob_age')
      if (age > 120) e.dob = t('step2_err_dob_inv')
    }
    if (!form.nationality) e.nat    = t('step2_err_nat')
    if (!form.address.trim()) e.addr  = t('step2_err_addr')
    if (!form.city.trim())    e.city  = t('step2_err_city')
    if (!form.postal.trim())  e.postal = t('step2_err_postal')
    setErrors(e)
    if (Object.keys(e).length === 0) onNext()
  }, [form, onNext, t])

  return (
    <div className="step">
      <div className="step-icon"><IconUser size={24} /></div>
      <h1 className="step-title">{t('step2_title')}</h1>
      <p className="step-subtitle">{t('step2_subtitle')}</p>

      <div className="info-banner w100" role="note">
        <IconInfo size={14} />
        <div><strong>{t('step2_banner_why')}</strong> {t('step2_banner_text')}</div>
      </div>

      <div className="form-grid w100">
        <div className="field mb0">
          <label htmlFor="fname">{t('step2_fname')} <span className="required" aria-label="required">*</span></label>
          <input id="fname" type="text" className={errors.fname ? 'err' : ''} placeholder={t('step2_fname_ph')}
            value={form.fname} autoComplete="given-name" aria-invalid={!!errors.fname}
            aria-describedby={errors.fname ? 'err-fname' : undefined} onChange={e => onChange('fname', e.target.value)} />
          <div id="err-fname" className="err-msg" role="alert">{errors.fname ?? ''}</div>
        </div>

        <div className="field mb0">
          <label htmlFor="lname">{t('step2_lname')} <span className="required" aria-label="required">*</span></label>
          <input id="lname" type="text" className={errors.lname ? 'err' : ''} placeholder={t('step2_lname_ph')}
            value={form.lname} autoComplete="family-name" aria-invalid={!!errors.lname}
            aria-describedby={errors.lname ? 'err-lname' : undefined} onChange={e => onChange('lname', e.target.value)} />
          <div id="err-lname" className="err-msg" role="alert">{errors.lname ?? ''}</div>
        </div>

        <div className="field mb0 full">
          <label htmlFor="dob">{t('step2_dob')} <span className="required" aria-label="required">*</span></label>
          <input id="dob" type="date" className={errors.dob ? 'err' : ''} value={form.dob} max={maxDob}
            autoComplete="bday" aria-invalid={!!errors.dob} aria-describedby="dob-hint err-dob"
            onChange={e => onChange('dob', e.target.value)} />
          <span id="dob-hint" className="helper">{t('step2_dob_hint')}</span>
          <div id="err-dob" className="err-msg" role="alert">{errors.dob ?? ''}</div>
        </div>

        <div className="field mb0 full">
          <label htmlFor="nationality">{t('step2_nationality')} <span className="required" aria-label="required">*</span></label>
          <select id="nationality" className={errors.nat ? 'err' : ''} value={form.nationality}
            autoComplete="country-name" aria-invalid={!!errors.nat}
            aria-describedby={errors.nat ? 'err-nat' : undefined} onChange={e => onChange('nationality', e.target.value)}>
            <option value="">{t('step2_select_country')}</option>
            {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div id="err-nat" className="err-msg" role="alert">{errors.nat ?? ''}</div>
        </div>

        <div className="field mb0 full">
          <label htmlFor="address">{t('step2_address')} <span className="required" aria-label="required">*</span></label>
          <input id="address" type="text" className={errors.addr ? 'err' : ''} placeholder={t('step2_addr_ph')}
            value={form.address} autoComplete="street-address" aria-invalid={!!errors.addr}
            aria-describedby={errors.addr ? 'err-addr' : undefined} onChange={e => onChange('address', e.target.value)} />
          <div id="err-addr" className="err-msg" role="alert">{errors.addr ?? ''}</div>
        </div>

        <div className="field mb0">
          <label htmlFor="city">{t('step2_city')} <span className="required" aria-label="required">*</span></label>
          <input id="city" type="text" className={errors.city ? 'err' : ''} placeholder={t('step2_city_ph')}
            value={form.city} autoComplete="address-level2" aria-invalid={!!errors.city}
            aria-describedby={errors.city ? 'err-city' : undefined} onChange={e => onChange('city', e.target.value)} />
          <div id="err-city" className="err-msg" role="alert">{errors.city ?? ''}</div>
        </div>

        <div className="field mb0">
          <label htmlFor="postal">{t('step2_postal')} <span className="required" aria-label="required">*</span></label>
          <input id="postal" type="text" className={errors.postal ? 'err' : ''} placeholder={t('step2_postal_ph')}
            value={form.postal} autoComplete="postal-code" aria-invalid={!!errors.postal}
            aria-describedby={errors.postal ? 'err-postal' : undefined} onChange={e => onChange('postal', e.target.value)} />
          <div id="err-postal" className="err-msg" role="alert">{errors.postal ?? ''}</div>
        </div>
      </div>

      <div className="w100 mt8">
        <Button onClick={validate}>{t('step2_btn')} <IconArrowRight size={14} /></Button>
      </div>
    </div>
  )
}
