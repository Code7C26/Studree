/* Service worker de Studree (Fase 16, ADR-025): instala la app y deja abrir el
 * shell sin conexión. Sin dependencias.
 *
 * Reglas (docs/features/mobile.md):
 * - CACHE-FIRST solo para el shell: `/assets/` (Vite), `/icons/`, `/logo.jpg` y
 *   la fuentes de Google. Son archivos con hash o inmutables.
 * - NETWORK-FIRST para navegaciones (SPA): si no hay red, se muestra el shell
 *   cacheado; los datos vienen de la cache de localStorage (ADR-007).
 * - NUNCA se cachea Supabase (base, Storage, auth) ni las Edge Functions
 *   (`functions/v1`): los datos del usuario no viven en un cache compartido.
 *
 * `CACHE` lleva versión: al desplegar una build nueva, la anterior se borra en
 * `activate` y el navegador reemplaza el SW con la próxima visita.
 */

const CACHE = 'studree-shell-v3'

/** Si la red no contesta en este tiempo, se abre el shell guardado. */
const NAV_TIMEOUT_MS = 8000

const SHELL = ['/', '/logo.jpg', '/icons/icon-192.png', '/icons/icon-512.png', '/manifest.webmanifest']

/**
 * Además del shell, se guardan TODOS los archivos del build (`sw-assets.json`,
 * que genera `vite.config.js`). Así las páginas lazy (Mi estudio, Perfil,
 * Flashcards…) abren sin señal aunque nunca se hayan visitado online.
 */
async function precache() {
  const cache = await caches.open(CACHE)
  await cache.addAll(SHELL)
  try {
    const response = await fetch('/sw-assets.json', { cache: 'no-cache' })
    if (!response.ok) return
    const files = await response.json()
    if (!Array.isArray(files)) return
    // Un archivo que falle no invalida la instalación: el resto queda cacheado.
    await Promise.all(files.map((file) => cache.add(file).catch(() => {})))
  } catch {
    // Sin lista (build vieja o sin conexión): alcanza con el shell.
  }
}

/** Orígenes cuyas respuestas sí se pueden guardar en cache (fuentes). */
const CACHEABLE_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com']

const isCacheablePath = (pathname) =>
  pathname.startsWith('/assets/') || pathname.startsWith('/icons/') || pathname === '/logo.jpg' || pathname === '/manifest.webmanifest'

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  const sameOrigin = url.origin === self.location.origin
  if (!sameOrigin && !CACHEABLE_HOSTS.includes(url.hostname)) return

  // Navegación: red primero; sin red (o si no contesta), el shell guardado.
  // El corte importa con wifi sin internet, donde el pedido quedaría colgado.
  if (request.mode === 'navigate') {
    let timer = null
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('navigation timeout')), NAV_TIMEOUT_MS)
    })
    const network = fetch(request).finally(() => clearTimeout(timer))
    event.respondWith(
      Promise.race([network, timeout])
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put('/', copy))
          }
          return response
        })
        .catch(() => caches.match(request).then((hit) => hit ?? caches.match('/'))),
    )
    return
  }

  // Assets y fuentes: cache primero; si no está, red (y se guarda si sirvió).
  if (sameOrigin ? isCacheablePath(url.pathname) : request.destination === 'style' || request.destination === 'font') {
    event.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ??
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone()
              caches.open(CACHE).then((cache) => cache.put(request, copy))
            }
            return response
          }),
      ),
    )
  }
})
