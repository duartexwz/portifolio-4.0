import { useState } from 'react'
import { m } from 'motion/react'

const CONSENT_KEY = 'md_legal_consent_v1'

const LEGAL_PAGES = [
  { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
  { label: 'Termos de Uso', href: '/termos-de-uso' },
]

const getConsentStatus = () => {
  if (typeof window === 'undefined') return 'unset'
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY)
    if (!raw) return 'unset'
    const parsed = JSON.parse(raw)
    if (parsed?.status === 'accepted' || parsed?.status === 'rejected') {
      return parsed.status
    }
    return 'unset'
  } catch {
    return 'unset'
  }
}

export function LegalConsentModal() {
  const [status, setStatus] = useState(() => getConsentStatus())

  if (status !== 'unset') return null

  const saveConsent = (newStatus) => {
    const value = { status: newStatus, updatedAt: new Date().toISOString() }
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value))
    } catch {
      // ignore storage errors
    }
    setStatus(newStatus)
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      className="fixed inset-x-3 bottom-3 md:inset-x-4 md:bottom-4 z-[101] flex justify-center pointer-events-none"
      role="dialog"
      aria-live="polite"
      aria-label="Preferências de privacidade"
    >
      <div className="pointer-events-auto w-[min(61.25rem,100%)] bg-ea-page text-ea-ink border border-ea-ink/20 rounded-2xl shadow-[0_12px_32px_rgba(23,20,18,0.12)] px-4 py-[1.125rem] md:px-6 md:py-5 flex flex-col md:flex-row items-stretch md:items-end justify-between gap-4 md:gap-6 font-ea-sans">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2.5 font-ea-display text-base font-bold text-ea-ink mb-2">
            <svg
              className="w-4 h-4 text-ea-accent shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Sua privacidade
          </p>

          <p className="text-sm text-ea-muted leading-[1.65] max-w-[45rem]">
            Uso cookies essenciais para o funcionamento do site e, com sua permissão, cookies de
            análise (Google Analytics) para entender como o portfólio é acessado e melhorar a
            experiência. Você pode aceitar ou recusar os cookies de análise.
          </p>

          <p className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs">
            {LEGAL_PAGES.map((page, index) => (
              <span key={page.label} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <span aria-hidden="true" className="text-ea-muted">
                    ·
                  </span>
                )}
                <a
                  href={page.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ea-accent font-semibold underline underline-offset-[3px] hover:text-ea-ink transition-colors"
                >
                  {page.label}
                </a>
              </span>
            ))}
          </p>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-stretch md:items-center gap-3 shrink-0 w-full md:w-auto">
          <button
            type="button"
            onClick={() => saveConsent('rejected')}
            className="w-full md:w-auto min-h-[2.75rem] px-5 py-2.5 rounded-full font-ea-display text-sm font-semibold whitespace-nowrap bg-ea-paper text-ea-ink border border-ea-ink/20 hover:bg-ea-ink/10 hover:border-ea-ink/40 transition-all cursor-pointer"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => saveConsent('accepted')}
            className="w-full md:w-auto min-h-[2.75rem] px-5 py-2.5 rounded-full font-ea-display text-sm font-semibold whitespace-nowrap bg-ea-ink text-ea-page border border-ea-ink hover:bg-ea-accent hover:border-ea-accent hover:shadow-sm transition-all cursor-pointer"
          >
            Aceitar
          </button>
        </div>
      </div>
    </m.div>
  )
}

export default LegalConsentModal