import { useEffect, useRef } from 'react'
import { actionLabel } from '../../../lib/assistant/requestBuilder.js'
import { ProposalCard } from './ProposalCard'
import { QuizWindow } from './QuizWindow'
import { useI18n } from '../../../hooks/useI18n.js'

const BUTTON = 'inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-text-muted transition-colors hover:text-text disabled:opacity-50'

/**
 * Ventana del resultado de una acción de texto del Brote (plan de estudio,
 * huecos, conexiones). Reusa `QuizWindow`. Lo que muestra no queda en el chat:
 * al cerrarla se descarta (y si todavía respondía, se corta el pedido).
 * El texto del modelo se pinta plano (`whitespace-pre-wrap`), nunca como HTML.
 * @param {Object} props
 * @param {import('../../../hooks/useAssistant.js').ActionResult} props.result
 * @param {() => void} props.onClose
 * @param {(id: string) => void} props.onAccept
 * @param {(id: string) => void} props.onReject
 */
export function ActionResultWindow({ result, onClose, onAccept, onReject }) {
  const { t } = useI18n()
  const { messages, proposals, busy, status, error, truncated } = result.chat
  const text = messages.filter((m) => m.role === 'assistant').map((m) => m.text).join('\n\n')
  const title = t('assistant.result.title', { action: actionLabel(result.action), scope: t(`assistant.scope.${result.scopeType}`) })
  const closeRef = useRef(/** @type {HTMLButtonElement|null} */ (null))

  // Al abrirse, el foco va a la ventana (Esc y Tab funcionan adentro).
  useEffect(() => {
    closeRef.current?.focus()
  }, [result.key])

  return (
    <QuizWindow open title={title} onClose={onClose}>
      <header className="border-b border-border px-5 py-3">
        <h2 className="font-display text-lg font-bold">{title}</h2>
      </header>
      <div role="log" aria-live="polite" aria-busy={busy} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4">
        {text && <p className="whitespace-pre-wrap break-words text-sm text-text">{text}</p>}
        {proposals.map((proposal) => (
          <ProposalCard key={proposal.id} proposal={proposal} onAccept={onAccept} onReject={onReject} />
        ))}
        {busy && <p className="text-xs text-text-muted">{status ?? t('assistant.chat.thinking')}</p>}
        {!busy && truncated && <p className="text-xs text-warn">{t('assistant.chat.truncated')}</p>}
        {error && (
          <p role="alert" className="rounded-lg border border-red-800 bg-red-950/40 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}
      </div>
      <footer className="flex items-center gap-2 border-t border-border px-4 py-3">
        <button ref={closeRef} type="button" onClick={onClose} className={`${BUTTON} ml-auto`}>
          {busy ? t('assistant.result.stop') : t('assistant.result.close')}
        </button>
      </footer>
    </QuizWindow>
  )
}
