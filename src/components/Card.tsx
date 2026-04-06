// components/Card.tsx — white background, lang picker fixed top-right
import { ReactNode } from 'react'
import { IconShield } from './Icons'
import LangPicker from './LangPicker'
import { useLang } from '../LangContext'
import './Card.css'

interface CardProps { children: ReactNode }

export default function Card({ children }: CardProps) {
  const { t } = useLang()
  return (
    <div className="card-page">

      {/* Language picker — fixed top-right, 48px from edge */}
      <div className="card-lang-bar">
        <LangPicker />
      </div>

      {/* Brand row — centred, no lang picker */}
      <div className="card-brand-row">
        <div className="card-brand" aria-label="Olkoo kyc">
          <div className="card-brand__mark" aria-hidden="true">
            <IconShield size={16} />
          </div>
          {t('brand')}
        </div>
      </div>

      {/* Card */}
      <main className="card" role="main" aria-label={t('card_aria')}>
        {children}
      </main>
    </div>
  )
}
