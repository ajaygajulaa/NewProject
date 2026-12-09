// Generates data/fixtures.json: a JSON array of 20,000 customer records, one per line.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const COUNT = 20000
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const lines = []
for (let id = 1; id <= COUNT; id++) {
  lines.push(
    `  {"id": ${id}, "name": "Customer ${id}", "email": "customer${id}@example.com"}`,
  )
}
mkdirSync(join(root, 'data'), { recursive: true })
writeFileSync(join(root, 'data', 'fixtures.json'), `[\n${lines.join(',\n')}\n]\n`)
