import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'
const folder = path.dirname(fileURLToPath(import.meta.url))
const frontend = path.dirname(folder)
const appPath = path.join(frontend, 'src', 'App.jsx')
const appText = readFileSync(appPath, 'utf8').replace(/\r\n/g, '\n')
const hash = createHash('sha256').update(appText).digest('hex')
if (hash !== '29460de0075467c06ef6316af0cbbb2a798ff6edce293815785afac10c17942a') {
  throw new Error('App.jsx differs from the uploaded 6582a3b baseline. Use CoinQuest-kyle-review and ask for an updated fixture config; do not edit this check to force it.')
}
const entryPath = path.join(frontend, 'src', 'main.jsx').replaceAll('\\', '/')
const mockPath = path.join(folder, 'mock-supabase.mjs')
export default defineConfig({
  root: frontend,
  plugins: [{
    name: 'coinquest-isolated-browser-fixtures', enforce: 'pre',
    resolveId(source, importer) {
      if (importer?.replaceAll('\\', '/').endsWith('/src/App.jsx') && ['./supabase', './supabase.js'].includes(source)) return mockPath
      return null
    },
    // Opening the ordinary index by accident still loads the fixture entry, never the real service.
    transformIndexHtml(html) {
      const routed = html.replace('src="/src/main.jsx"', 'src="/browser-tests/main.jsx"')
      return routed.includes('id="fixture-panel"') ? routed : routed.replace('<body>', '<body><aside id="fixture-panel" aria-label="Browser fixture controls"></aside>')
    },
    load(id) {
      if (id.replaceAll('\\', '/') === entryPath) throw new Error('Use the browser-tests entry page.')
      return null
    },
  }, react()],
  server: {
    host: '127.0.0.1', port: 5180, strictPort: true,
    open: '/browser-tests/index.html?case=BB-02',
    headers: { 'Content-Security-Policy': "connect-src 'self' ws://127.0.0.1:5180 ws://localhost:5180" },
  },
})
