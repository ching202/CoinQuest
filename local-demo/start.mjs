import { execFileSync, spawnSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { root, status } from './control.mjs'

execFileSync(process.execPath, ['local-demo/prepare.mjs'], { cwd: root, stdio: 'inherit', windowsHide: true })
console.log('Starting the pinned managed Supabase stack; first run downloads official container images.')
const result = spawnSync('pnpm dlx supabase@3.5.0 --workdir local-demo start --runtime docker --eager', {
  cwd: root, shell: true, encoding: 'utf8', windowsHide: true, maxBuffer: 16 * 1024 * 1024,
})
writeFileSync(new URL('./start.log', import.meta.url), (result.stdout || '') + (result.stderr || ''))
if (result.status !== 0) throw new Error('Local startup failed. Inspect local-demo/start.log (contains local credentials; do not commit).')
const config = status()
const ids = execFileSync('docker', ['ps', '--filter', `label=com.supabase.stack=${config.stackId}`, '--format', '{{.ID}}'], { encoding: 'utf8', windowsHide: true }).trim().split(/\r?\n/)
if (!ids.length || ids.some(id => !/^[a-f0-9]+$/.test(id))) throw new Error('Cannot identify local stack containers')
const containers = JSON.parse(execFileSync('docker', ['inspect', ...ids], { encoding: 'utf8', windowsHide: true }))
for (const container of containers) {
  for (const bindings of Object.values(container.NetworkSettings.Ports)) {
    if ((bindings || []).some(binding => binding.HostIp !== '127.0.0.1')) {
      spawnSync('pnpm dlx supabase@3.5.0 --workdir local-demo stop', { cwd: root, shell: true, stdio: 'ignore', windowsHide: true })
      throw new Error('Stopped the local stack because a Docker port was not loopback-only')
    }
  }
}
execFileSync(process.execPath, ['local-demo/control.mjs', 'env'], { cwd: root, stdio: 'inherit', windowsHide: true })
console.log('Local API ready: http://127.0.0.1:54421; Studio: http://127.0.0.1:54423')
console.log('Start the App: node frontend/node_modules/vite/bin/vite.js --config frontend/vite.local.config.mjs')
