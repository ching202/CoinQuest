import { copyFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'

const original = new URL('../supabase/migrations/202611240001_complete_quest.sql', import.meta.url)
const local = new URL('./supabase/migrations/202611240001_complete_quest.sql', import.meta.url)
await mkdir(new URL('./supabase/migrations/', import.meta.url), { recursive: true })
await copyFile(original, local)
console.log('Copied the unchanged quest correction into the local-only migration chain.')
console.log('SHA256:', createHash('sha256').update(await readFile(original)).digest('hex'))
console.log('Local project:', fileURLToPath(new URL('./', import.meta.url)))
