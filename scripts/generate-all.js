// Generates data/big-dump.sql, data/catalog.json and src/zones/zone-01..14.ts.
// Usage: node scripts/generate-all.js
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pad = (n, w) => String(n).padStart(w, '0')

mkdirSync(join(root, 'data'), { recursive: true })
mkdirSync(join(root, 'src/zones'), { recursive: true })

const dump = []
for (let i = 1; i <= 150000; i++) {
  dump.push(`insert into orders values (${i}, 'a fairly long row of order seed data');`)
}
writeFileSync(join(root, 'data/big-dump.sql'), dump.join('\n') + '\n')

const catalog = []
for (let i = 1; i <= 20000; i++) {
  catalog.push(`{"id": ${i}, "name": "Item ${i}", "sku": "SKU-${pad(i, 6)}"}`)
}
writeFileSync(join(root, 'data/catalog.json'), '[\n' + catalog.join(',\n') + '\n]\n')

for (let z = 1; z <= 14; z++) {
  const rows = []
  for (let i = 1; i <= 800; i++) {
    rows.push(`  { id: ${i}, code: "Z${pad(z, 2)}-${pad(i, 4)}", label: "Zone ${z} spot ${i}" },`)
  }
  const body = `export const zone${pad(z, 2)} = [\n${rows.join('\n')}\n]\n`
  writeFileSync(join(root, `src/zones/zone-${pad(z, 2)}.ts`), body)
}
