// Generates data/seed.sql: a products table with 150,000 rows (deterministic).
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROWS = 150000
const BATCH = 1000
const WORDS = ['durable', 'compact', 'classic', 'modern', 'premium', 'light', 'smart', 'sturdy']

function description(id) {
  const text = `${WORDS[id % WORDS.length]} ${WORDS[(id * 7) % WORDS.length]} item no ${id} for daily use`
  return text.padEnd(40, '.').slice(0, 40)
}

const out = ['CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, description TEXT);\n']
for (let start = 1; start <= ROWS; start += BATCH) {
  const rows = []
  for (let id = start; id < start + BATCH && id <= ROWS; id++) {
    rows.push(`(${id},'Item ${id}','${description(id)}')`)
  }
  out.push(`INSERT INTO products VALUES\n${rows.join(',\n')};\n`)
}

const target = resolve(dirname(fileURLToPath(import.meta.url)), '../data/seed.sql')
mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, out.join(''))
