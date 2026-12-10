import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('./', import.meta.url))
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, 'VITE_')
  if (env.VITE_SUPABASE_URL !== 'http://127.0.0.1:54421' || !env.VITE_SUPABASE_ANON_KEY) {
    throw new Error('Run node local-demo/control.mjs env from the repository root before starting the local demo')
  }
  return {
    root,
    server: { host: '127.0.0.1', port: 5181, strictPort: true },
    plugins: [react(), {
      name: 'identify-local-test-environment',
      transformIndexHtml() {
        return [{ tag: 'aside', attrs: { 'aria-label': 'Test environment', style: 'padding:12px;text-align:center;background:#12362b;color:white;font:16px system-ui' },
          children: 'LOCAL TEST DATABASE • Disposable sample data • Saves persist on this computer', injectTo: 'body-prepend' }]
      },
    }],
  }
})
