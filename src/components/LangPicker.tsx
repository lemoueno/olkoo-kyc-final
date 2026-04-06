// LangPicker.tsx — floating language selector
import { useState, useRef, useEffect } from 'react'
import { useLang } from '../LangContext'
import { LANGUAGES } from '../i18n'
import './LangPicker.css'

export default function LangPicker() {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const current = LANGUAGES.find(l => l.code === lang) ?? LANGUAGES[0]

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="lang-picker" ref={ref}>
      <button
        className="lang-trigger"
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
      >
        <span className="lang-flag">{current.flag}</span>
        <span className="lang-code">{current.code.toUpperCase()}</span>
        <span className="lang-chevron" aria-hidden="true">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <ul className="lang-dropdown" role="listbox" aria-label="Select language">
          {LANGUAGES.map(l => (
            <li
              key={l.code}
              className={`lang-option${l.code === lang ? ' active' : ''}`}
              role="option"
              aria-selected={l.code === lang}
              onClick={() => { setLang(l.code); setOpen(false) }}
            >
              <span className="lang-flag">{l.flag}</span>
              {l.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
