import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const price = (id) => (((id * 7) % 90) + 9.99).toFixed(2)

const csv = ['id,name,price']
for (let id = 1; id <= 2000; id++) csv.push(`${id},Product ${id},${price(id)}`)

const items = []
for (let id = 1; id <= 500; id++) {
  items.push(`  { id: ${id}, name: 'Product ${id}', price: ${price(id)} }`)
}

mkdirSync(join(root, 'data'), { recursive: true })
mkdirSync(join(root, 'vendor'), { recursive: true })
writeFileSync(join(root, 'data/products.csv'), csv.join('\n') + '\n')
writeFileSync(
  join(root, 'vendor/products-data.js'),
  `export const products = [\n${items.join(',\n')},\n]\n`,
)
