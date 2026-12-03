/**
 * Links de internet en las hojas: tocarlos los abre en otra pestaña.
 *
 * El link de TipTap va con `openOnClick: false` (ver SheetEditor.jsx), así que
 * sin esto un link a una página no llevaba a ningún lado. Los adjuntos
 * (`adjunto:`) y los `[[temas]]` tienen su propio click: acá solo se abren
 * direcciones `http`, `https` y `mailto` (nunca `javascript:` ni otras).
 * Ver docs/features/sheet-editor.md.
 */

import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'

const WEB_PROTOCOLS = ['http:', 'https:', 'mailto:']

/** Algo con forma de dominio sin protocolo (`youtube.com/...`, `www.unc.edu.ar`). */
const BARE_DOMAIN = /^[^\s/:]+\.[^\s/:]+(?:[/?#]\S*)?$/

/**
 * La dirección a abrir para el `href` de un link, o `null` si no es una página
 * web ni un mail. Un dominio sin protocolo (`youtube.com/watch?v=…`) se abre
 * con `https://`.
 * @param {unknown} href
 * @returns {string|null}
 */
export function webLinkHref(href) {
  if (typeof href !== 'string') return null
  const text = href.trim()
  if (!text) return null
  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(text) ? text : BARE_DOMAIN.test(text) ? `https://${text}` : null
  if (!candidate) return null
  try {
    const url = new URL(candidate)
    return WEB_PROTOCOLS.includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

/**
 * Si el click (botón principal) cayó sobre un link web, lo abre con `open` y
 * devuelve `true`; si no, `false` (sigue el click normal del editor).
 * @param {{button?: number, target?: any, preventDefault?: () => void}} event
 * @param {(href: string) => void} open
 * @returns {boolean}
 */
export function handleWebLinkClick(event, open) {
  if ((event?.button ?? 0) !== 0) return false
  const anchor = typeof event?.target?.closest === 'function' ? event.target.closest('a[href]') : null
  const href = webLinkHref(anchor?.getAttribute('href'))
  if (!href) return false
  event.preventDefault?.()
  open(href)
  return true
}

/** Abre en otra pestaña, sin darle a la página acceso a Studree. */
function openInNewTab(href) {
  window.open(href, '_blank', 'noopener,noreferrer')
}

export const WebLinkClick = Extension.create({
  name: 'webLinkClick',

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('webLinkClick'),
        props: {
          handleClick: (_view, _pos, event) => handleWebLinkClick(event, openInNewTab),
        },
      }),
    ]
  },
})
