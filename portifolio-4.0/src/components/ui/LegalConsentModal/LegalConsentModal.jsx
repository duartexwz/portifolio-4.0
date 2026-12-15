import { useState } from 'react'
import { m } from 'motion/react'

const CONSENT_KEY = 'md_legal_consent_v1'

const LEGAL_PAGES = [
  { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
  { label: 'Termos de Uso', href: '/termos-de-uso' },
]

const hasConsent = () => {
  if (typeof window === 'undefined') return false
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY)
    if (!raw) return false
    const parsed = JSON.parse(raw)
    return parsed?.status === 'accepted'
  } catch {
    // ignore parse errors and treat as no consent
    return false
  }
}

export function LegalConsentModal() {
  const [open, setOpen] = useState(hasConsent)

  const accept = () => {
    const value = { status: 'accepted', updatedAt: new Date().toISOString() }
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value))
    } catch {
      // ignore storage errors
    }
    setOpen(false)
  }

  if (!open) return null

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[101] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Consentimento de termos e privacidade"
    >
      <m.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-ea-page text-ea-ink rounded-[16px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-ea-border/20"
      >
        <h2 className="font-ea-display font-bold text-[clamp(24px,4vw,28px)] leading-[1.1] tracking-[-0.03em] mb-4 text-ea-ink">
          Consentimento de uso
        </h2>
        <p className="text-ea-muted leading-[1.6] mb-6 text-sm md:text-base">
          Para continuar navegando, aceita nossos termos de uso e política de privacidade? Você pode ler os documentos completos clicando nos links abaixo.
        </p>
        <div className="flex flex-wrap gap-2 mb-6 text-sm">
          {LEGAL_PAGES.map((page) => (
            <a
              key={page.label}
              href={page.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ea-accent font-medium underline underline-offset-2 hover:text-ea-ink transition-colors"
            >
              {page.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={accept}
            className="ea-cta inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium uppercase tracking-[0.08em] text-ea-page bg-ea-ink rounded-full hover:bg-ea-accent transition-colors"
          >
            Aceitar e continuar
          </button>
        </div>
      </m.div>
    </m.div>
  )
}

export default LegalConsentModal
