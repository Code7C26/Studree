import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Emite `sw-assets.json` con todos los archivos del build (JS, CSS, imágenes).
 * El service worker lo usa para precachear también los chunks lazy (Mi estudio,
 * Perfil, etc.) y que abran sin señal aunque nunca se hayan visitado online.
 * Ver `public/sw.js` y `docs/features/mobile.md`.
 */
function swAssetList() {
  return {
    name: 'studree-sw-asset-list',
    apply: 'build',
    generateBundle(_options, bundle) {
      const files = Object.values(bundle)
        .filter((item) => !item.fileName.endsWith('.map'))
        .map((item) => `/${item.fileName}`)
      this.emitFile({
        type: 'asset',
        fileName: 'sw-assets.json',
        source: JSON.stringify(files),
      })
    },
  }
}

// Configuración de Vite — https://vite.dev/config/
export default defineConfig({
  plugins: [react(), swAssetList()],
})
